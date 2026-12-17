import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These pages were folded into others; keep old links working.
  async redirects() {
    return [
      { source: "/approach", destination: "/capabilities#approach", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
    ];
  },
};

export default nextConfig;
