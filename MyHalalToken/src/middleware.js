import { authMiddleware } from "@clerk/clerk-react";
 
// This example protects all routes including api/trpc routes
// Please edit this to allow other routes to be public as needed.
// See https://clerk.com/docs/references/nextjs/auth-middleware for more information about configuring your middleware
export default authMiddleware({
  // Only protect specific routes that need authentication
  publicRoutes: [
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
  ],
  
  // Routes that require authentication
  protectedRoutes: [
    "/api/(.*)",
    "/protected/(.*)",
    "/user/(.*)",
    "/account/(.*)",
  ],
  
  // Don't redirect on auth pages
  ignoredRoutes: [
    "/login",
    "/signup",
  ],
});