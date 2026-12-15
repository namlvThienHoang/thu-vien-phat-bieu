import type { MetadataRoute } from "next";
import { site, catalog } from "@/generated/public";
import { siteOrigin } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/bai-phat-bieu", "/video",
    ...site.occasions.map(item => "/dip/" + item.slug),
    ...catalog.speeches.map(item => "/bai-phat-bieu/" + item.slug),
    ...catalog.guides.map(item => "/huong-dan/" + item.slug),
  ];
  return paths.map(path => ({ url: new URL(path, siteOrigin).href }));
}
