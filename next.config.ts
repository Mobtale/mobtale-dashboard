import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One self-contained server for the container image (see Dockerfile).
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
