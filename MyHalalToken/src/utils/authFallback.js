/**
 * Simple fallback for Clerk authentication when it fails to load
 */

export const isAuthenticated = () => {
  // Try to use Clerk's authentication if available
  if (window.Clerk && window.Clerk.user) {
    return !!window.Clerk.user.id;
  }
  
  // Fall back to local storage
  return window.clerkFallback?.getAuthenticated() || false;
};

export const setAuthenticated = (value) => {
  if (window.clerkFallback) {
    window.clerkFallback.setAuthenticated(value);
  }
};

export const getUser = () => {
  // Try to use Clerk's user if available
  if (window.Clerk && window.Clerk.user) {
    return window.Clerk.user;
  }
  
  // Return a minimal user object
  return {
    id: 'fallback-user',
    firstName: 'Guest',
    lastName: 'User',
    fullName: 'Guest User',
    primaryEmailAddress: 'guest@example.com'
  };
};