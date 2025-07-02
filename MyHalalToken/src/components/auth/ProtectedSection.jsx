import React from 'react';
import { SignedIn, SignedOut } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';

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