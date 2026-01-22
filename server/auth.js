import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from './db.js'; // Adjust path to your db file

const router = express.Router();
const saltRounds = 10;

// Signup Route
router.post("/signup", async (req, res) => {
    const { email, password } = req.body;
    try {
        const userCheck = await db.query("SELECT * FROM users WHERE email = $1", [email]);
        if (userCheck.rows.length > 0) {
            return res.status(409).send({ message: 'User already exists' });
        }

        const hash = await bcrypt.hash(password, saltRounds);
        const result = await db.query(
            "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id", 
            [email, hash]
        );
        
        res.status(201).send({ message: 'User registered', userId: result.rows[0].id });
    } catch (err) {
        res.status(500).send({ message: 'Internal Server Error' });
    }
});

// Login Route
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
        if (result.rows.length === 0) return res.status(401).send({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, result.rows[0].password_hash);
        if (isMatch) {
            const token = jwt.sign(
                { userId: result.rows[0].id, email: result.rows[0].email },
                process.env.JWT_SECRET,
                {expiresIn: '1d'});
            res.status(200).send({ message: 'Login successful' });
        } else {
            res.status(401).send({ message: 'Invalid credentials' });
        }
    } catch (err) {
        res.status(500).send('Internal Server Error');
    }
});

export const verifyToken = (req, res, next) => {
    // Get token from the 'Authorization' header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format: Bearer <TOKEN>

    if (!token) return res.status(401).json({ message: 'Access Denied: No token provided' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Attach user info (userId, email) to the request object
        next();             // Proceed to the actual route handler
    } catch (err) {
        res.status(403).json({ message: 'Invalid or expired token' });
    }
};

router.get("/profile-data", verifyToken, async (req, res) => {
    // req.user was attached by the middleware!
    const user = await db.query("SELECT email, name FROM users WHERE id = $1", [req.user.userId]);
    res.json(user.rows[0]);
});

export default router;