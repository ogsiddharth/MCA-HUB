import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export lets Netlify (or any static host) serve the site for free
  // with zero server runtime needed. All dynamic routes use generateStaticParams.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
