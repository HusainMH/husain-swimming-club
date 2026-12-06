/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `npm run build` writes a static site to out/ (no server needed), so it can be hosted anywhere.
  output: "export",
};
export default nextConfig;
