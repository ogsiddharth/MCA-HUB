import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pure static export: generates ready-to-host HTML/CSS/JS inside `out/`.
  // Google Drive hosts all PDFs — zero backend, database, or server runtime needed.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
