// Simple auth configuration for client-side use

// All routes are public by default
export const publicRoutes = [
  "/",
  "/dashboard",
  "/modern-dashboard",
  "/dashboard-demo",
  "/trade",
  "/trade/(.*)",
  "/halal-assets",
  "/staking",
  "/nft-marketplace",
  "/compliance-dashboard",
  "/education",
  "/partnerships",
  "/fatwa",
  "/fatwa/(.*)",
  "/zakat",
  "/settings",
  "/company/(.*)",
  "/support/(.*)",
  "/legal/(.*)",
  "/login",
  "/signup",
];

// These routes should only be accessible to authenticated users
export const protectedRoutes = [
  "/api/(.*)",
  "/protected/(.*)",
  "/user/(.*)",
  "/account/(.*)",
];

// Helper function to check if a route requires authentication
export const requiresAuth = (path) => {
  return protectedRoutes.some(route => {
    // Convert route pattern to regex
    const pattern = new RegExp(`^${route.replace(/\(.*\)/, '.*')}$`);
    return pattern.test(path);
  });
};

// No middleware export - we'll handle auth in the React components