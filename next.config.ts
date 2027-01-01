import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old washzilla.co.uk addresses, kept working after the domain moves here.
  async redirects() {
    const commercial = "/services/commercial-exterior-cleaning";
    return [
      { source: "/pages/restaurant-food-premises-cleaning", destination: `${commercial}/restaurants`, permanent: true },
      { source: "/pages/public-sector-council-cleaning", destination: `${commercial}/public-sector`, permanent: true },
      { source: "/pages/automotive-transport-cleaning", destination: `${commercial}/vehicle-dealerships`, permanent: true },
      { source: "/pages/contact", destination: "/contact", permanent: true },
      { source: "/blogs/news", destination: "/", permanent: true },
      { source: "/pages/care-home-exterior-cleaning", destination: `${commercial}/care-homes`, permanent: true },
      { source: "/pages/office-business-park-cleaning", destination: `${commercial}/offices`, permanent: true },
      { source: "/pages/school-exterior-cleaning-services", destination: `${commercial}/schools`, permanent: true },
      { source: "/pages/hotel-hospitality-cleaning", destination: `${commercial}/hotels`, permanent: true },
      { source: "/pages/industrial-warehouse-cleaning", destination: `${commercial}/industrial-units`, permanent: true },
      { source: "/pages/construction-development-cleaning", destination: `${commercial}/construction`, permanent: true },
      { source: "/pages/property-management-cleaning", destination: `${commercial}/property-management`, permanent: true },
      { source: "/blogs/news/professional-exterior-cleaning-for-care-homes-safe-low-disruption-solutions", destination: `${commercial}/care-homes`, permanent: true },
      { source: "/blogs/news/professional-playground-cleaning-for-schools-safe-hygienic-outdoor-spaces", destination: `${commercial}/schools`, permanent: true },
      // Any other old blog post goes to the blog.
      { source: "/blogs/news/:slug*", destination: "/blog", permanent: true },
      // The vercel.app copy sends visitors to the real domain (Google's verification file stays).
      { source: "/:path((?!google672f6a8f8ddb9069).*)", has: [{ type: "host", value: "washzilla-website.vercel.app" }], destination: "https://washzilla.co.uk/:path", permanent: true },
      { source: "/pages/about-us", destination: "/about", permanent: true },
      { source: "/pages/the-washzilla-philosophy", destination: "/about", permanent: true },
      { source: "/pages/faqs", destination: "/about", permanent: true },
      { source: "/pages/driveway-cleaning", destination: "/services/driveway-cleaning", permanent: true },
    ];
  },
  // Keep resized photos for 31 days so they are not rebuilt often.
  images: { minimumCacheTTL: 2678400 },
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
