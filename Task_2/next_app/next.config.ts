import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    // Pin the workspace root to the app directory: a package-lock.json
    // exists in a parent folder and would otherwise be picked as the root.
    root: __dirname,
  },
};

export default nextConfig;
