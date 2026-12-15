import Link from "next/link";
import { ArrowRight, Film } from "lucide-react";
import { Artwork, Breadcrumb } from "@/components/library";
import { site, catalog } from "@/generated/public";
import { pageMetadata } from "@/lib/metadata";

const { occasions, banner } = site;

export const metadata = pageMetadata("/video", banner.title, banner.description, banner.image);

export default async function VideoPage({ searchParams }: { searchParams: Promise<{ occasion?: string | string[] }> }) {
  const { occasion } = await searchParams;
  const current = occasions.find(o => o.slug === occasion);
  const videos = catalog.videos.filter(item => !current || item.occasion === current.slug);
  return <main id="main" className="shell inner-main">
    <Breadcrumb items={[{label:"Video"}]} />
    <div className="page-banner"><Artwork kind="video" media={banner.image} banner /><div className="banner-copy"><h1>{banner.title}</h1><p>{banner.description}</p></div></div>
    <section className="section-block"><nav aria-label="Chọn dịp cho video" className="filters">
      <Link aria-current={!current ? "page" : undefined} href="/video" scroll={false}>Tất cả</Link>{occasions.map(o =>
        <Link key={o.slug} aria-current={current === o ? "page" : undefined} href={`/video?occasion=${o.slug}`} scroll={false}>{o.name}</Link>)}</nav>
      {videos.map(video => <article key={video.slug} id={video.slug} className="sample-card">
        <Artwork kind={video.occasion} media={video.poster} />
        <div className="card-body"><h3>{video.title}</h3><p>{video.description}</p>
          <a className="text-link" href={`https://www.youtube.com/watch?v=${video.youtubeId}`}>Mở trên YouTube</a>
        </div>
      </article>)}
      {!videos.length && <div className="empty"><span className="empty-icon"><Film size={30}/></span><h2>Chưa có video minh họa</h2><p>Bạn có thể đọc lời mẫu để chuẩn bị trong lúc chờ video.</p>
        <Link className="text-link" href={current ? `/dip/${current.slug}` : "/bai-phat-bieu"}>{current ? `Xem bài mẫu dịp ${current.name.toLowerCase()}` : "Xem danh sách bài mẫu"} <ArrowRight size={17} /></Link>
      </div>}
    </section>
  </main>;
}
