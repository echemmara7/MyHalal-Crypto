import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the modern dashboard mockup
    navigate('/modern-dashboard');
  }, [navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Welcome to MyHalal Crypto</h1>
        <p>Redirecting to dashboard...</p>
      </div>
    </div>
  );
};

export default HomePage;