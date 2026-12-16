import type { NextConfig } from "next";

/**
 * SITE_URL is the canonical address (build time). Requests for its www/apex twin
 * (www.andrews.software <-> andrews.software) get a permanent redirect to it.
 */
const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;
const isPublicHost = siteUrl !== undefined && siteUrl.hostname.includes(".") && !/^[\d.]+$/.test(siteUrl.hostname);
const twinHost = isPublicHost
  ? siteUrl.hostname.startsWith("www.")
    ? siteUrl.hostname.slice(4)
    : `www.${siteUrl.hostname}`
  : undefined;

const nextConfig: NextConfig = {
  // Self-contained server in .next/standalone for the Docker image (see Dockerfile).
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      ...(siteUrl && twinHost
        ? [
            {
              source: "/:path*",
              has: [{ type: "host" as const, value: twinHost.replaceAll(".", "\\.") }],
              destination: `${siteUrl.origin}/:path*`,
              permanent: true,
            },
          ]
        : []),
      // Lens links also work as query strings: /?lens=finance -> /finance
      {
        source: "/",
        has: [{ type: "query", key: "lens", value: "(?<lens>finance|engineering)" }],
        destination: "/:lens",
        permanent: false,
      },
      { source: "/projects", destination: "/#projects", permanent: false },
    ];
  },
};

export default nextConfig;
