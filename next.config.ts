import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/About",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/Projects",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/Services",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/Contact",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
