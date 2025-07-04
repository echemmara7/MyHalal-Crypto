/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Use Pages Router if NEXT_PAGES_ROUTER environment variable is set
  ...(process.env.NEXT_PAGES_ROUTER
    ? {}
    : {
        // App Router configuration
        experimental: {
          appDir: true,
        },
      }),
};

module.exports = nextConfig;