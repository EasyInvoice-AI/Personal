/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Static export has no image server; photos are pre-sized WebP in public/assets/redesign.
  images: { unoptimized: true },
};

export default nextConfig;
