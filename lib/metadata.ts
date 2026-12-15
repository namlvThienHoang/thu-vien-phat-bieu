import type { Metadata } from "next";
import type { Media } from "./content/types";

export const siteOrigin = new URL(process.env.SITE_URL ?? "http://127.0.0.1:3100");

export function pageMetadata(path: string, title: string, description: string, image?: Media): Metadata {
  const canonical = new URL(path, siteOrigin);
  const images = image && "src" in image ? [{ url: new URL(image.src, siteOrigin), alt: image.alt }] : undefined;
  return {
    title, description,
    alternates: { canonical },
    openGraph: {
      title, description, url: canonical, siteName: "Thư viện phát biểu", locale: "vi_VN", images,
    },
  };
}
