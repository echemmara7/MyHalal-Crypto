import React, { useState, useEffect } from 'react';
import { useAuth, useUser } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import { requiresAuth } from '../../middleware';
import { isAuthenticated } from '../../utils/authFallback';
import web3Service from '../../services/web3Service';

/**
 * A component that handles authentication logic for routes
 * Redirects to login if a protected route is accessed without authentication
 */
const AuthWrapper = ({ children }) => {
  const { isLoaded, userId } = useAuth();
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const [authChecked, setAuthChecked] = useState(false);
  
  const { isLoaded: userLoaded, user } = useUser();
  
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
  
  // Link wallet with user account when both are available
  useEffect(() => {
    const linkWalletToUser = async () => {
      if (userLoaded && user && web3Service.isConnected && web3Service.account) {
        try {
          // In a real implementation, we would call an API to link the wallet
          // For now, we'll just log it
          console.log(`Linking wallet ${web3Service.account} to user ${user.id}`);
          
          // Example of how this would work with a real API:
          // const response = await fetch('/api/link-wallet', {
          //   method: 'POST',
          //   headers: {
          //     'Content-Type': 'application/json',
          //     'Authorization': `Bearer ${await user.getToken()}`
          //   },
          //   body: JSON.stringify({
          //     walletAddress: web3Service.account
          //   })
          // });
          // 
          // if (!response.ok) {
          //   throw new Error('Failed to link wallet');
          // }
        } catch (error) {
          console.error("Failed to link wallet to user:", error);
        }
      }
    };
    
    linkWalletToUser();
  }, [userLoaded, user, web3Service.isConnected, web3Service.account]);
  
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