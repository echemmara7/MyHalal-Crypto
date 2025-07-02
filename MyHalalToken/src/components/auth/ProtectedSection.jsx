import React, { useState, useEffect } from 'react';
import { SignedIn, SignedOut, useAuth } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import { isAuthenticated } from '../../utils/authFallback';

/**
 * A component that conditionally renders content based on authentication status
 * without forcing redirects
 */
const ProtectedSection = ({ 
  children, 
  fallback, 
  showSignInButton = true,
  signInButtonText = "Sign In to Access"
}) => {
  const navigate = useNavigate();
  const { isLoaded } = useAuth();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  
  useEffect(() => {
    // If Clerk auth is loaded, use its result
    if (isLoaded) {
      // We'll let SignedIn/SignedOut components handle this case
      setAuthChecked(true);
      return;
    }
    
    // If Clerk auth is taking too long, use fallback after 1 second
    const timer = setTimeout(() => {
      if (!isLoaded) {
        const isAuth = isAuthenticated();
        setAuthenticated(isAuth);
        setAuthChecked(true);
      }
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [isLoaded]);
  
  // If auth is still being checked and Clerk isn't loaded, show loading
  if (!authChecked && !isLoaded) {
    return <div className="p-4 text-center">Loading...</div>;
  }
  
  // If using fallback auth
  if (authChecked && !isLoaded) {
    if (authenticated) {
      return <>{children}</>;
    } else {
      return fallback || (
        <div className="p-6 border border-[var(--border-color)] rounded-lg bg-[var(--card-bg)] text-center">
          <h3 className="text-lg font-medium mb-2">Authentication Required</h3>
          <p className="text-sm text-gray-500 mb-4">
            You need to be signed in to access this content
          </p>
          {showSignInButton && (
            <button 
              onClick={() => navigate('/login')}
              className="px-4 py-2 bg-[#00a651] text-white rounded-md hover:bg-[#008a44] transition-colors"
            >
              {signInButtonText}
            </button>
          )}
        </div>
      );
    }
  }
  
  // If Clerk is loaded, use its components
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        {fallback || (
          <div className="p-6 border border-[var(--border-color)] rounded-lg bg-[var(--card-bg)] text-center">
            <h3 className="text-lg font-medium mb-2">Authentication Required</h3>
            <p className="text-sm text-gray-500 mb-4">
              You need to be signed in to access this content
            </p>
            {showSignInButton && (
              <button 
                onClick={() => navigate('/login')}
                className="px-4 py-2 bg-[#00a651] text-white rounded-md hover:bg-[#008a44] transition-colors"
              >
                {signInButtonText}
              </button>
            )}
          </div>
        )}
      </SignedOut>
    </>
  );
};

export default ProtectedSection;