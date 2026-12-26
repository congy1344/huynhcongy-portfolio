import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";

const BASE_URL = "https://huynhcongy-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((project) => ({
      url: `${BASE_URL}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${BASE_URL}/demos/nori-kato-architects/index.html`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
