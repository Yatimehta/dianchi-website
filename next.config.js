/** @type {import('next').NextConfig} */
const nextConfig = {
  // Preserve trailing slashes to match static site behavior
  trailingSlash: false,
  // Disable strict mode for development (can enable later)
  reactStrictMode: true,
  // Allow images from any source during development
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
