import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  // async headers() {
  //   return [{
  //     source: "/(.*)",
  //     headers: [
  //       {key:"X-Content-Type-Options", value: "nosniff"},
  //       {key:"Content-Security-Policy", value: "default-src 'self'"},
  //     ]
  //   }]
  // },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
