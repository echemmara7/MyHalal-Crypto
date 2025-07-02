import React, { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import { requiresAuth } from '../../middleware';
import { isAuthenticated } from '../../utils/authFallback';

/**
 * A component that handles authentication logic for routes
 * Redirects to login if a protected route is accessed without authentication
 */
const AuthWrapper = ({ children }) => {
  const { isLoaded, userId } = useAuth();
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const [authChecked, setAuthChecked] = useState(false);
  
  useEffect(() => {
    // If Clerk auth is loaded, we can proceed with its result
    if (isLoaded) {
      setAuthChecked(true);
      return;
    }
    
    // If Clerk auth is taking too long, use fallback after 2 seconds
    const timer = setTimeout(() => {
      if (!isLoaded) {
        console.log('Using auth fallback');
        setAuthChecked(true);
      }
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [isLoaded]);
  
  // Wait for auth check
  if (!authChecked) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }
  
  // Check if the current route requires authentication
  const needsAuth = requiresAuth(currentPath);
  
  // If route requires auth and user is not authenticated (using Clerk or fallback)
  const authenticated = isLoaded ? !!userId : isAuthenticated();
  
  if (needsAuth && !authenticated) {
    // Use setTimeout to avoid immediate redirect that might cause issues
    setTimeout(() => {
      navigate('/login', { state: { from: currentPath } });
    }, 100);
    return null;
  }
  
  // Otherwise, render the children
  return <>{children}</>;
};

export default AuthWrapper;