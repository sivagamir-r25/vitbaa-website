import type { NextConfig } from "next";

const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL;
const directusImageHost = directusUrl ? new URL(directusUrl) : null;

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      ...(directusImageHost
        ? [
          {
            protocol: directusImageHost.protocol.slice(0, -1) as
              | "http"
              | "https",
            hostname: directusImageHost.hostname,
            port: directusImageHost.port,
            pathname: "/assets/**",
          },
        ]
        : []),
      { protocol: "http", hostname: "localhost", port: "8055", pathname: "/assets/**" },
    ],
  },
};

export default nextConfig;
