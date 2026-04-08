import type { MetadataRoute } from "next";
import { services, siteConfig } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteConfig.url}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/services`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    ...services.map((service) => ({
      url: `${siteConfig.url}/services/${service.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
