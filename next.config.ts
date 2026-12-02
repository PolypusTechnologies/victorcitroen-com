import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.victorcitroen.com" }],
        destination: "https://victorcitroen.com/:path*",
        permanent: true,
      },
      // polypustech.com (the old company domain) → victorcitroen.com
      {
        source: "/:path*",
        has: [{ type: "host", value: "polypustech.com" }],
        destination: "https://victorcitroen.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.polypustech.com" }],
        destination: "https://victorcitroen.com/:path*",
        permanent: true,
      },
      // Hub removed 2026-12-02 — the front door is the consultancy site.
      { source: "/", destination: "/systems", permanent: false },
      { source: "/media", destination: "https://vccmedia.ch/", permanent: true },
      { source: "/media/:path*", destination: "https://vccmedia.ch/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return [{ source: "/privacy", destination: "/privacy.html" }];
  },
};

export default nextConfig;
