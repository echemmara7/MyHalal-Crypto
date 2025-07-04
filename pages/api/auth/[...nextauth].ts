// This file is required for Pages Router to work with Clerk
import { authMiddleware } from '@clerk/nextjs';
import { NextApiRequest, NextApiResponse } from 'next';

export default authMiddleware({
  publicRoutes: ['/api/(.*)'],
});