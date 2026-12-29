import type { MetadataRoute } from "next";
import { site } from "@/data/resumedata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, { url: `${site.url}/projects` }];
}
