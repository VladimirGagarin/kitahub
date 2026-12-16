/** @type {import('next').NextConfig} */
const isGhPages = process.env.GITHUB_PAGES === "true";
const repo = "kitahub";

const nextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ["192.168.100.4"],
  output: isGhPages ? "export" : undefined,
  basePath: isGhPages ? `/${repo}` : "",
  assetPrefix: isGhPages ? `/${repo}/` : undefined,
  images: { unoptimized: isGhPages },
  trailingSlash: isGhPages,
};

export default nextConfig;
