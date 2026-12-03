import type { NextConfig } from "next";

/**
 * The site is now one page. Old routes from the previous studio site point
 * to the matching section so existing links don't 404. They are temporary
 * (307) so a route can come back later without browsers caching the redirect.
 */
const nextConfig: NextConfig = {
  redirects() {
    return [
      { source: "/home", destination: "/", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/portfolio", destination: "/#projects", permanent: false },
      { source: "/case-studies", destination: "/#projects", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/services", destination: "/", permanent: false },
      { source: "/blog", destination: "/", permanent: false },
      { source: "/blog/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
