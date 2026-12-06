/** @type {import("next").NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
};

export default nextConfig;
