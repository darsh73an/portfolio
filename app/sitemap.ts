import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", ...projects.map(({ slug }) => `/projects/${slug}`)];
  return pages.map((page) => ({ url: new URL(page, siteUrl).href }));
}
