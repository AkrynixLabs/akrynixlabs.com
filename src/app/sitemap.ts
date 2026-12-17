import type { MetadataRoute } from "next";

const routes = ["", "/about", "/capabilities", "/approach", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://akrynixlabs.com${route}`,
    lastModified: new Date(),
  }));
}
