/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Use Pages Router if NEXT_PAGES_ROUTER environment variable is set
  ...(process.env.NEXT_PAGES_ROUTER
    ? {}
    : {
        // App Router is now the default in Next.js 14, no need for experimental flag
      }),
};

module.exports = nextConfig;