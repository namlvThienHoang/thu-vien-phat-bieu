import type { ComponentType } from "react";

export type OccasionSlug = "cuoc-hop" | "buoi-tiec" | "dam-cuoi";
export type Media = { src: string; alt: string } | { placeholder: OccasionSlug };
export type Occasion = {
  slug: OccasionSlug;
  name: string;
  description: string;
  image: Media;
  banner?: Media;
};

type Banner = { title: string; description: string; image?: Media };
export type Site = {
  hero: Banner & { emphasis: string };
  banner: Banner;
  occasions: Occasion[];
};

type Entry = {
  slug: string;
  title: string;
  occasion: OccasionSlug;
  publishedAt: string;
  updatedAt?: string;
  status: "draft" | "published";
};

export type Speech = Entry & {
  summary: string;
  role: string;
  roleLabel: string;
  durationMinutes: number;
  featured: boolean;
  cover: Media;
  videoSlug?: string;
  load: () => Promise<{ default: ComponentType; outline: string[]; tips: string[]; speechText: string }>;
};
export type Guide = Entry & {
  summary: string;
  cover: Media;
  relatedSpeechSlugs: string[];
  load: () => Promise<{ default: ComponentType }>;
};
export type Video = Entry & {
  youtubeId: string;
  durationSeconds: number;
  description?: string;
  poster: Media;
  load: () => Promise<{ default: ComponentType }>;
};
export type Catalog = { speeches: Speech[]; guides: Guide[]; videos: Video[] };
export type Report = {
  file: string;
  status: string;
  errors: string[];
  warnings: string[];
  source?: string;
  key?: string;
};
