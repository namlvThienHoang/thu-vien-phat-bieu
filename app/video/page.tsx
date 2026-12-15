import Link from "next/link";
import { ArrowRight, Film } from "lucide-react";
import { Artwork, Breadcrumb } from "@/components/library";
import { occasions } from "@/lib/prototype";

export const metadata = { title: "Thư viện video" };

export default async function VideoPage({ searchParams }: { searchParams: Promise<{ occasion?: string | string[] }> }) {
  const { occasion } = await searchParams;
  const current = occasions.find(o => o.slug === occasion);
  return <main id="main" className="shell inner-main">
    <Breadcrumb items={[{label:"Video"}]} />
    <div className="page-banner"><Artwork kind="video" banner /><div className="banner-copy"><h1>Thư viện video</h1><p>Xem cách mở lời, ngắt nhịp và gửi lời cảm ơn trong từng dịp.</p></div></div>
    <section className="section-block"><nav aria-label="Chọn dịp cho video" className="filters">
      <Link aria-current={!current ? "page" : undefined} href="/video" scroll={false}>Tất cả</Link>{occasions.map(o =>
        <Link key={o.slug} aria-current={current === o ? "page" : undefined} href={`/video?occasion=${o.slug}`} scroll={false}>{o.name}</Link>)}</nav>
      <div className="empty"><span className="empty-icon"><Film size={30}/></span><h2>Chưa có video minh họa</h2><p>Bạn có thể đọc lời mẫu để chuẩn bị trong lúc chờ video.</p>
        <Link className="text-link" href={current ? `/dip/${current.slug}` : "/bai-phat-bieu"}>{current ? `Xem bài mẫu dịp ${current.name.toLowerCase()}` : "Xem danh sách bài mẫu"} <ArrowRight size={17} /></Link>
      </div>
    </section>
  </main>;
}
