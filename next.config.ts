import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
  unoptimized: true,
},
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
