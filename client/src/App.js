import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import the components you created
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import Home from './pages/Home';

function App() {
  return (
    <Router>
       <Routes>
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Home />} />
    </Routes>
    </Router>
  );
}

export default App;