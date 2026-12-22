import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The API only accepts requests from www.dspalums.com, so send visitors there
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "dspalums\\.com" }],
        destination: "https://www.dspalums.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
