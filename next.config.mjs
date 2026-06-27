/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export — fast, CDN-friendly, ideal for Netlify hosting.
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    // Required for `output: export`; images are served as-is (still lazy-loaded).
    unoptimized: true,
  },
};

export default nextConfig;
