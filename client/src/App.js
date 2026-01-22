import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import the components you created
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Default route: Redirects home to login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* 2. Login Route */}
        <Route path="/login" element={<LoginPage />} />

        {/* 3. Signup Route */}
        <Route path="/signup" element={<SignupPage />} />

        {/* 4. Catch-all: 404 Not Found (Optional) */}
        <Route path="*" element={<div className="p-10 text-center">404 - Page Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;