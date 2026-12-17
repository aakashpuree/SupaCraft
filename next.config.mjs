/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Pure-frontend site: `npm run build` emits a fully static site into `out/`
  // that can be served by any static host (no Node server needed).
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
