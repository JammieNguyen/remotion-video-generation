import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Remotion's renderer/bundler use native binaries and Node APIs, so keep them
  // out of Next's server bundling and let them load via native require.
  serverExternalPackages: ["@remotion/bundler", "@remotion/renderer"],
};

export default nextConfig;
