import React, { useState, useEffect } from 'react';
import { SignedIn, SignedOut, useUser, useAuth } from '@clerk/clerk-react';
import { isAuthenticated, getUser } from '../../utils/authFallback';

/**
 * A component that displays personalized content for authenticated users
 * and generic content for unauthenticated users
 */
const UserContent = ({ 
  authenticatedContent, 
  unauthenticatedContent,
  loadingContent = <div>Loading...</div>
}) => {
  const { isLoaded: userLoaded, user } = useUser();
  const { isLoaded: authLoaded } = useAuth();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [fallbackUser, setFallbackUser] = useState(null);
  
  useEffect(() => {
    // If Clerk auth is loaded, we'll use its components
    if (authLoaded && userLoaded) {
      setAuthChecked(true);
      return;
    }
    
    // If Clerk auth is taking too long, use fallback after 1 second
    const timer = setTimeout(() => {
      if (!authLoaded || !userLoaded) {
        const isAuth = isAuthenticated();
        setAuthenticated(isAuth);
        if (isAuth) {
          setFallbackUser(getUser());
        }
        setAuthChecked(true);
      }
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [authLoaded, userLoaded]);
  
  // If auth is still being checked and Clerk isn't loaded, show loading
  if (!authChecked && (!authLoaded || !userLoaded)) {
    return loadingContent;
  }
  
  // If using fallback auth
  if (authChecked && (!authLoaded || !userLoaded)) {
    if (authenticated && fallbackUser) {
      return typeof authenticatedContent === 'function' 
        ? authenticatedContent(fallbackUser) 
        : authenticatedContent;
    } else {
      return unauthenticatedContent;
    }
  }
  
  // If Clerk is loaded, use its components
  return (
    <>
      <SignedIn>
        {typeof authenticatedContent === 'function' 
          ? authenticatedContent(user) 
          : authenticatedContent}
      </SignedIn>
      <SignedOut>
        {unauthenticatedContent}
      </SignedOut>
    </>
  );
};

export default UserContent;