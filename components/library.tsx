import Link from "next/link";
import { ArrowRight, ChevronRight, Clock3, MicVocal, Presentation, Wine, Flower2, UserRound } from "lucide-react";
import Image from "next/image";
import type { Media, Occasion, Speech } from "@/lib/content/types";
import { site } from "@/generated/public";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className="crumb" aria-label="Đường dẫn"><ol><li><Link href="/">Trang chủ</Link></li>{items.map(({label, href}) =>
    <li key={label}><ChevronRight size={14} aria-hidden />{href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
  )}</ol></nav>;
}

// Khung đồ họa CSS thay ảnh trong giai đoạn duyệt bố cục.
export function Artwork({ kind, banner = false, media }: {
  kind: Occasion["slug"] | "hero" | "video";
  banner?: boolean;
  media?: Media;
}) {
  if (media && "src" in media) {
    return <div className={banner ? "art art-banner" : "art"}>
      <Image src={media.src} alt={media.alt} fill className="object-cover"
        sizes={banner ? "(max-width: 1200px) 100vw, 1184px" : "(max-width: 650px) 100vw, 50vw"} />
    </div>;
  }
  return <div aria-hidden className={`art art-${kind}${banner ? " art-banner" : ""}`}>
    <div className="art-rings" /><div className="art-border" />
    {kind === "hero" ? <div className="mic">
      <div className="mic-foot" /><div className="mic-stem" /><div className="mic-yoke" />
      <div className="mic-head"><div className="mic-slats" /><div className="mic-spine" /></div>
    </div> : kind === "dam-cuoi" ? <div className="emblem rings"><i /><i /><Flower2 /></div> :
      kind === "buoi-tiec" ? <div className="emblem glasses"><Wine /><Wine /></div> :
      <div className="emblem">{kind === "video" ? <MicVocal /> : <Presentation />}</div>}
  </div>;
}

export function SampleCard({ sample }: { sample: Speech }) {
  const occasion = site.occasions.find(item => item.slug === sample.occasion);
  return <Link href={`/bai-phat-bieu/${sample.slug}`} className="sample-card">
    <Artwork kind={sample.occasion} media={sample.cover} />
    <div className="sample-card-body"><span className="kicker">{occasion?.name}</span><h3>{sample.title}</h3><p>{sample.summary}</p>
      <Meta sample={sample} /><span className="text-link">Đọc bài mẫu <ArrowRight size={17} aria-hidden /></span>
    </div>
  </Link>;
}

export function Meta({ sample }: { sample: Speech }) {
  return <div className="meta"><span><UserRound aria-hidden />{sample.roleLabel}</span><span><Clock3 aria-hidden />Mục tiêu {sample.durationMinutes} phút</span></div>;
}
