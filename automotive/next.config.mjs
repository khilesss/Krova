/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: fast, CDN-friendly, and compatible with Netlify Forms
  // and the git-based Decap CMS used for listing management.
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
