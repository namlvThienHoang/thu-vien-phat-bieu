import Link from "next/link";
import { ArrowDown, ArrowUpRight, BookOpen } from "lucide-react";
import { Artwork, SampleCard } from "@/components/library";
import { site, catalog } from "@/generated/public";
import { featuredSpeech } from "@/lib/content/listing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata("/", "Thư viện phát biểu", site.hero.description, site.hero.image),
  title: { absolute: "Thư viện phát biểu" },
};

export default function Home() {
  const { hero, occasions } = site;
  const featured = featuredSpeech(catalog.speeches);
  return <main id="main">
    <section className="hero"><div className="shell hero-inner">
      <div className="hero-copy"><p className="kicker"><span className="short-rule" />Thư viện phát biểu</p>
        <h1>{hero.title}<br /><em>{hero.emphasis}</em></h1>
        <p className="hero-desc">{hero.description}</p>
        <Link className="button" href="/#chon-dip">Chọn dịp phát biểu <ArrowDown size={17} /></Link>
      </div>
      <Artwork kind="hero" media={hero.image} />
    </div></section>
    <div className="shell"><section id="chon-dip" className="section-block">
      <div className="section-heading"><h2>Bạn sắp phát biểu ở đâu?</h2><div className="heading-rule" /></div>
      <div className="occasion-grid">{occasions.map(o => <Link className="occasion-card" key={o.slug} href={`/dip/${o.slug}`}>
        <Artwork kind={o.slug} media={o.image} /><div className="card-body"><div className="flex items-center justify-between gap-3"><h3>{o.name}</h3><ArrowUpRight aria-hidden size={20} /></div><p>{o.description}</p></div>
      </Link>)}</div>
    </section>
    {featured && <section className="section-block featured">
      <div className="section-heading"><BookOpen aria-hidden size={24}/><h2>Bài mẫu nổi bật</h2><div className="heading-rule" /></div>
      <SampleCard sample={featured} />
    </section>}</div>
  </main>;
}
