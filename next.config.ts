import type { NextConfig } from "next";

// GitHub Pages serves a project site from /<repo>/ until a custom domain is
// attached. The deploy workflow passes that prefix in PAGES_BASE_PATH; with a
// custom domain (or locally) it is empty.
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
