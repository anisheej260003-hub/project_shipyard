
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/project_shipyard",
  trailingSlash: true,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
