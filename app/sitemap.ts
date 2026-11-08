import type { MetadataRoute } from "next";
import { services, siteUrl } from "./content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/services", "/about", "/contact", ...services.map(({ slug }) => "/services/" + slug)]
    .map((path) => ({ url: new URL(path, siteUrl).href }));
}
