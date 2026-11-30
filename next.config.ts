import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["alabarda.com.br", "www.alabarda.com.br"],
  images: {
    qualities: [75, 90],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.alabarda.com.br" }],
        destination: "https://alabarda.com.br/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
