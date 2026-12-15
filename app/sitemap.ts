import type { MetadataRoute } from "next";
import { site, catalog } from "@/generated/public";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL ?? "http://127.0.0.1:3100";
  const paths = [
    "/", "/bai-phat-bieu", "/video",
    ...site.occasions.map(item => "/dip/" + item.slug),
    ...catalog.speeches.map(item => "/bai-phat-bieu/" + item.slug),
    ...catalog.guides.map(item => "/huong-dan/" + item.slug),
  ];
  return paths.map(path => ({ url: new URL(path, origin).href }));
}
