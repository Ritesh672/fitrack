import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, CheckCircle2 } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';




const SignupPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  function handleChange(event){
    const {name , value} = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]:value
    }));
  }
  
  // handle the submit

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    console.log(formData)
    try {
      const response = await axios.post("http://localhost:5000/auth/signup", formData);
      console.log(response.data);
      alert("Account created successfully");
      navigate("/");

      // You might want to redirect the user or clear the form here
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side: Branding/Promotion */}
      <div className="hidden lg:flex lg:w-1/2 bg-indigo-600 p-12 flex-col justify-between text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="w-12 h-12 bg-white rounded-xl mb-8 flex items-center justify-center text-indigo-600 font-bold text-2xl">L</div>
          <h2 className="text-5xl font-bold leading-tight">Start your <br/>journey today.</h2>
          <p className="text-indigo-100 mt-6 text-lg max-w-md">Join over 10,000+ developers building incredible things on our platform.</p>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4 bg-indigo-500/30 p-4 rounded-2xl backdrop-blur-sm border border-indigo-400/20">
            <CheckCircle2 className="text-indigo-200" />
            <p className="text-sm">Access to premium developer tools</p>
          </div>
          <div className="flex items-center gap-4 bg-indigo-500/30 p-4 rounded-2xl backdrop-blur-sm border border-indigo-400/20">
            <CheckCircle2 className="text-indigo-200" />
            <p className="text-sm">Collaborative workspace integration</p>
          </div>
        </div>

        {/* Abstract shapes for design */}
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-64 h-64 bg-indigo-400 rounded-full blur-3xl opacity-30"></div>
      </div>

      {/* Right Side: Signup Form */}
      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-8 lg:p-24">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-md w-full"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Create an account</h2>
          <p className="text-gray-500 mb-8">Let's get you set up with a new account.</p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  name='email' 
                  onChange={handleChange} 
                  value={formData.email} 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  name='password' 
                  onChange={handleChange} 
                  value={formData.password} 
                  type="password" 
                  placeholder="Min. 8 characters" 
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                {error}
              </div>
            )}

            <button 
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg active:scale-[0.98] mt-4 flex items-center justify-center gap-2
                ${loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account? <a href="/login" className="text-indigo-600 font-bold hover:underline">Log in</a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SignupPage;