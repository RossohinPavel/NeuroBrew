import type { NextConfig } from "next";
import { ENV } from "./src/shared/env";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    agentFeedback: false
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: [
          {
            loader: "@svgr/webpack",
            options: {
              dimensions: false,
            },
          },
        ],
        as: "*.js",
      },
    },
  },
  rewrites() {
    if (ENV.NODE_ENV !== "development" || !ENV.BACKEND_URL) return [];

    return [
      {
        source: "/api/:path*",
        destination: `${ENV.BACKEND_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
