import React from 'react';
import { SignedIn, SignedOut, useUser } from '@clerk/clerk-react';

/**
 * A component that displays personalized content for authenticated users
 * and generic content for unauthenticated users
 */
const UserContent = ({ 
  authenticatedContent, 
  unauthenticatedContent,
  loadingContent = <div>Loading...</div>
}) => {
  const { isLoaded, user } = useUser();
  
  if (!isLoaded) {
    return loadingContent;
  }
  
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