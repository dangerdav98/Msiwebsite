import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/es", "/services", "/how-it-works", "/about", "/book"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
