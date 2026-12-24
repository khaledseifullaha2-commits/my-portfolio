import type { MetadataRoute } from "next";

const BASE = "https://khaledseifullaha.vercel.app";

const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/job-poster", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
