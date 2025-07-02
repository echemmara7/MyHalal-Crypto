
import React from 'react';
import { SignUp } from '@clerk/clerk-react';
import { motion } from 'framer-motion';

const SignUpPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="flex justify-center items-center min-h-[calc(100vh-200px)] py-12 bg-gradient-to-br from-background to-background/80"
    >
      <div className="p-4 sm:p-8 bg-card rounded-xl shadow-2xl glassmorphic w-full max-w-md">
        <SignUp 
          path="/signup" 
          routing="path" 
          signInUrl="/login" 
          redirectUrl="/dashboard"
          afterSignUpUrl="/dashboard"
        />
      </div>
    </motion.div>
  );
};

export default SignUpPage;
