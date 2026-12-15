import type { NextConfig } from "next";
import { cvUrl, siteUrl } from "./src/lib/business";

// One project serves two sites:
//   www.kuldeepcodez.com  business site, src/app/(business)
//   cv.kuldeepcodez.com   personal portfolio, src/app/cv
// Locally, use localhost:3000 and cv.localhost:3000.
const cvHost = [
  { type: "host" as const, value: "cv\\.(kuldeepcodez\\.com|localhost)" },
];
const mainHost = [
  { type: "host" as const, value: "(www\\.)?kuldeepcodez\\.com" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/cv", has: mainHost, destination: cvUrl, permanent: false },
      { source: "/cv", has: cvHost, destination: "/", permanent: false },
      {
        source: "/privacy",
        has: cvHost,
        destination: `${siteUrl}/privacy`,
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: cvHost, destination: "/cv" },
        // Each site has its own icon, including for requests to /favicon.ico.
        { source: "/favicon.ico", has: cvHost, destination: "/favicon-cv.ico" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
