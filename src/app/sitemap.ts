import type { MetadataRoute } from "next";

const routes = ["", "/capabilities", "/products", "/careers", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://akrynixlabs.com${route}`,
    lastModified: new Date(),
  }));
}
