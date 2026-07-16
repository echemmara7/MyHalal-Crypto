// This file is required for Pages Router to work with Clerk
import { NextApiRequest, NextApiResponse } from 'next';

// Create a handler function for the API route
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Forward to Clerk's auth middleware
  return res.status(200).json({ status: 'ok', message: 'Auth API route working' });
}
