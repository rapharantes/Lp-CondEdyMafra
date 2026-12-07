/** @type {import("next").NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.edymafracondominio.com.br" }],
        destination: "https://edymafracondominio.com.br/:path*",
        permanent: true,
      },
    ];
  },
  poweredByHeader: false,
};

export default nextConfig;
