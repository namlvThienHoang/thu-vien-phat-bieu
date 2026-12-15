import Link from "next/link";
import { ArrowRight, ChevronRight, Clock3, MicVocal, Presentation, Wine, Flower2, UserRound } from "lucide-react";
import { type Occasion, sample, sampleUrl } from "@/lib/prototype";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className="crumb" aria-label="Đường dẫn"><ol><li><Link href="/">Trang chủ</Link></li>{items.map(({label, href}) =>
    <li key={label}><ChevronRight size={14} aria-hidden />{href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
  )}</ol></nav>;
}

// Khung đồ họa CSS thay ảnh trong giai đoạn duyệt bố cục.
export function Artwork({ kind, banner = false }: { kind: Occasion["slug"] | "hero" | "video"; banner?: boolean }) {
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

export function SampleCard() {
  return <Link href={sampleUrl} className="sample-card">
    <Artwork kind="dam-cuoi" />
    <div className="sample-card-body"><span className="kicker">Đám cưới</span><h3>{sample.title}</h3><p>{sample.summary}</p>
      <Meta /><span className="text-link">Đọc bài mẫu <ArrowRight size={17} aria-hidden /></span>
    </div>
  </Link>;
}

export function Meta() {
  return <div className="meta"><span><UserRound aria-hidden />{sample.role}</span><span><Clock3 aria-hidden />Mục tiêu {sample.targetMinutes} phút</span></div>;
}

export function Listing({ occasion }: { occasion?: Occasion }) {
  return <main id="main" className="shell inner-main">
    <Breadcrumb items={occasion ? [{label:"Bài mẫu", href:"/bai-phat-bieu"},{label:occasion.name}] : [{label:"Bài mẫu"}]} />
    <div className="page-banner"><Artwork kind={occasion?.slug ?? "hero"} banner /><div className="banner-copy">
      <h1>{occasion?.name ?? "Bài phát biểu mẫu"}</h1><p>{occasion?.description ?? "Chọn lời phát biểu phù hợp với dịp và vai trò của bạn."}</p>
    </div></div>
    <section className="section-block"><h2>Bài mẫu{occasion ? " cho dịp này" : " theo dịp"}</h2>
      {(!occasion || occasion.slug === sample.occasion) ? <SampleCard /> : <div className="empty"><h3>Chưa có bài mẫu cho dịp này</h3><Link className="text-link" href="/bai-phat-bieu">Xem danh sách bài mẫu <ArrowRight size={17} /></Link></div>}
    </section>
  </main>;
}
