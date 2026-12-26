import type { MetadataRoute } from "next";
import { branches, doctors, treatments } from "@/data/mock";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority,
  });
  return [
    entry("/", 1),
    entry("/doctors", 0.9),
    entry("/locations", 0.9),
    entry("/treatments", 0.9),
    entry("/categories", 0.7),
    entry("/terms", 0.5),
    ...doctors.map((d) => entry(`/doctors/${d.slug}`, 0.8)),
    ...branches.map((b) => entry(`/locations/${b.slug}`, 0.8)),
    ...treatments.map((tr) => entry(`/treatments/${tr.id}/add`, 0.6)),
  ];
}
