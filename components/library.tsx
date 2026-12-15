import Link from "next/link";
import { ArrowRight, ChevronRight, Clock3, MicVocal, Presentation, Wine, Flower2, UserRound } from "lucide-react";
import Image from "next/image";
import type { Media, Occasion, Speech } from "@/lib/content/types";
import { catalog, site } from "@/generated/public";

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

export function Listing({ occasion }: { occasion?: Occasion }) {
  const matches = (entry: { occasion: string }) => !occasion || entry.occasion === occasion.slug;
  const speeches = catalog.speeches.filter(matches);
  const guides = catalog.guides.filter(matches);
  return <main id="main" className="shell inner-main">
    <Breadcrumb items={occasion ? [{label:"Bài mẫu", href:"/bai-phat-bieu"},{label:occasion.name}] : [{label:"Bài mẫu"}]} />
    <div className="page-banner"><Artwork kind={occasion?.slug ?? "hero"} media={occasion?.banner ?? occasion?.image} banner /><div className="banner-copy">
      <h1>{occasion?.name ?? "Bài phát biểu mẫu"}</h1><p>{occasion?.description ?? "Chọn lời phát biểu phù hợp với dịp và vai trò của bạn."}</p>
    </div></div>
    <section className="section-block"><h2>Bài mẫu{occasion ? " cho dịp này" : " theo dịp"}</h2>
      {speeches.map(sample => <SampleCard key={sample.slug} sample={sample} />)}
      {!speeches.length && <div className="empty">
        <h3>{occasion ? "Chưa có bài mẫu cho dịp này" : "Chưa có bài mẫu"}</h3>
        <Link className="text-link" href={occasion ? "/bai-phat-bieu" : "/#chon-dip"}>
          {occasion ? "Xem danh sách bài mẫu" : "Chọn dịp phát biểu"} <ArrowRight size={17} />
        </Link>
      </div>}
    </section>
    {guides.length > 0 && <section className="section-block"><h2>Hướng dẫn</h2>
      {guides.map(guide => <Link key={guide.slug} className="text-link" href={`/huong-dan/${guide.slug}`}>{guide.title}</Link>)}
    </section>}
  </main>;
}
