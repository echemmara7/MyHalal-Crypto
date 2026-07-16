import { authMiddleware, redirectToSignIn } from "@clerk/nextjs";
import { NextResponse } from "next/server";

export default authMiddleware({
  // Public routes that don't require authentication
  publicRoutes: [
    "/",
    "/api(.*)",
    "/sign-in(.*)",
    "/sign-up(.*)",
  ],
  
  // Routes that will redirect to sign-in if user is not authenticated
  afterAuth(auth, req) {
    // If the user is not signed in and is trying to access a protected route,
    // redirect them to the sign-in page
    if (!auth.userId && !auth.isPublicRoute) {
      return redirectToSignIn({ returnBackUrl: req.url });
    }

    // If the user is signed in and is trying to access the home page,
    // redirect them to the dashboard
    if (auth.userId && req.nextUrl.pathname === "/") {
      const dashboardUrl = new URL("/dashboard", req.url);
      return NextResponse.redirect(dashboardUrl);
    }

    return NextResponse.next();
  },
});

export const config = {
  matcher: [
    // Match all routes except static files, api routes, and Next.js internals
    "/((?!.*\\..*|_next).*)",
    "/",
    "/(api|trpc)(.*)",
  ],
};