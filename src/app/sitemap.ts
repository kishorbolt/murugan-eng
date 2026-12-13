import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/clients",
    "/gallery",
    "/contact",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/services" || route === "/contact" ? 0.9 : 0.8,
  }));
}
