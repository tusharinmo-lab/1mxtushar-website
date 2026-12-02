import type { MetadataRoute } from "next";
import { demoUrl, demos } from "@/lib/demos";
import { site } from "@/lib/site";
import { tools, toolUrl } from "@/lib/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/demos/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/tools/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/skills/`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...demos.map((demo) => ({
      url: demoUrl(demo.slug),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...tools.map((tool) => ({
      url: `${site.url}${toolUrl(tool.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
