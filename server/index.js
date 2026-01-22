import dotenv from 'dotenv';
import express from 'express';
import db from './db.js';
import authRoutes from './auth.js';



dotenv.config();

const app = express();
const port = 5000;
app.use(express.json());







app.use('/auth', authRoutes); // use verifytoken to verify routes that need authentication

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
