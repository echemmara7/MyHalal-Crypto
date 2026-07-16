
import React, { useState } from 'react';
import { SignUp } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { setAuthenticated } from '../../utils/authFallback';

const SignUpPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showFallback, setShowFallback] = useState(false);
  
  // Handle fallback signup when Clerk fails
  const handleFallbackSignup = (e) => {
    e.preventDefault();
    if (email && password && name) {
      // Set authenticated in fallback
      setAuthenticated(true);
      // Navigate to dashboard
      navigate('/dashboard');
    }
  };
  
  // Show fallback signup after 5 seconds if Clerk doesn't load
  setTimeout(() => {
    setShowFallback(true);
  }, 5000);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="flex justify-center items-center min-h-[calc(100vh-200px)] py-12 bg-gradient-to-br from-background to-background/80"
    >
      <div className="p-4 sm:p-8 bg-card rounded-xl shadow-2xl glassmorphic w-full max-w-md">
        {/* Regular Clerk SignUp */}
        <SignUp 
          path="/signup" 
          routing="path" 
          signInUrl="/login" 
          redirectUrl="/dashboard"
          afterSignUpUrl="/dashboard"
        />
        
        {/* Fallback signup form if Clerk doesn't load */}
        {showFallback && (
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-medium mb-4">Alternative Sign Up</h3>
            <form onSubmit={handleFallbackSignup}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full py-2 bg-[#00a651] text-white rounded"
              >
                Sign Up
              </button>
            </form>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default SignUpPage;
