import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old washzilla.co.uk addresses, kept working after the domain moves here.
  async redirects() {
    const commercial = "/services/commercial-exterior-cleaning";
    return [
      { source: "/pages/restaurant-food-premises-cleaning", destination: commercial, permanent: true },
      { source: "/pages/public-sector-council-cleaning", destination: commercial, permanent: true },
      { source: "/pages/automotive-transport-cleaning", destination: commercial, permanent: true },
      { source: "/pages/contact", destination: "/contact", permanent: true },
      { source: "/blogs/news", destination: "/", permanent: true },
    ];
  },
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
