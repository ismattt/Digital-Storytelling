import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Keeps Next.js looking only inside this folder (fixes the package-lock.json warning).
  turbopack: { root: path.join(__dirname) },
};

export default nextConfig;
