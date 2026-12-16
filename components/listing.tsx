import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { catalog, site } from "@/generated/public";
import { durations, listSpeeches, type Query } from "@/lib/content/listing";
import type { Occasion } from "@/lib/content/types";
import { Artwork, Breadcrumb, SampleCard } from "./library";

type Results = ReturnType<typeof listSpeeches>;

function Filters({ results }: { results: Results }) {
  const { path, role, roles, duration } = results;
  return <form method="get" action={path} className="speech-filters" autoComplete="off">
    <label>Vai trò
      <select name="role" defaultValue={role}>
        <option value="">Tất cả</option>
        {Array.from(roles, ([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </label>
    <label>Thời lượng
      <select name="duration" defaultValue={duration}>
        <option value="">Tất cả</option>
        {Array.from(durations, ([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </label>
    <button className="button" type="submit">Áp dụng</button>
    {results.count > 0 && (role || duration) && <Link href={path} className="text-link">Xóa bộ lọc</Link>}
  </form>;
}

function Pagination({ results: { page, pages, href } }: { results: Results }) {
  if (pages < 2) return null;
  return <nav aria-label="Phân trang" className="pagination">
    {page > 1 && <Link href={href(page - 1)} rel="prev"><ChevronLeft size={16} />Trang trước</Link>}
    <span aria-current="page">Trang {page} / {pages}</span>
    {page < pages && <Link href={href(page + 1)} rel="next">Trang sau<ChevronRight size={16} /></Link>}
  </nav>;
}

function Guides({ occasion }: { occasion?: Occasion }) {
  const groups = (occasion ? [occasion] : site.occasions).map(group => ({
    ...group, guides: catalog.guides.filter(item => item.occasion === group.slug),
  })).filter(group => group.guides.length);
  if (!groups.length) return null;
  return <section className="section-block" aria-labelledby="guides">
    <h2 id="guides">Hướng dẫn</h2>
    <div className="guide-groups">{groups.map(group => <div key={group.slug}>
      {!occasion && <h3>{group.name}</h3>}
      {group.guides.map(guide => <Link key={guide.slug} className="text-link" href={`/huong-dan/${guide.slug}`}>
        {guide.title}<ArrowRight size={17} aria-hidden />
      </Link>)}
    </div>)}</div>
  </section>;
}

export function Listing({ occasion, query }: { occasion?: Occasion; query: Query }) {
  const results = listSpeeches(catalog.speeches, query, occasion?.slug);
  if (results.redirectTo) redirect(results.redirectTo);
  const { hasSpeeches, path, count, items } = results;
  const usePhotoLayout = occasion && !occasion.banner && "src" in occasion.image;
  return <main id="main" className="shell inner-main">
    <Breadcrumb items={occasion ? [{label:"Bài mẫu", href:"/bai-phat-bieu"},{label:occasion.name}] : [{label:"Bài mẫu"}]} />
    <div className={usePhotoLayout ? "page-banner page-banner-photo" : "page-banner"}>
      <Artwork kind={occasion?.slug ?? "hero"} media={occasion?.banner ?? occasion?.image}
        banner={!usePhotoLayout} />
      <div className="banner-copy">
        <h1>{occasion?.name ?? "Bài phát biểu mẫu"}</h1>
        <p>{occasion?.description ?? "Chọn lời phát biểu phù hợp với dịp và vai trò của bạn."}</p>
      </div>
    </div>
    <section className="section-block">
      <h2>{hasSpeeches ? `${count} bài mẫu` : "Bài mẫu"}</h2>
      {hasSpeeches && <Filters key={results.href(results.page)} results={results} />}
      {count > 0 ? <div className="occasion-grid speech-grid">
        {items.map(sample => <SampleCard key={sample.slug} sample={sample} />)}
      </div> : <div className="empty">
        {hasSpeeches ? <>
          <h3>Không tìm thấy bài mẫu phù hợp</h3>
          <Link className="text-link" href={path}>Xóa bộ lọc <ArrowRight size={17} /></Link>
        </> : <>
          <h3>{occasion ? "Chưa có bài mẫu cho dịp này" : "Chưa có bài mẫu"}</h3>
          <Link className="text-link" href={occasion ? "/bai-phat-bieu" : "/#chon-dip"}>
            {occasion ? "Xem danh sách bài mẫu" : "Chọn dịp phát biểu"} <ArrowRight size={17} />
          </Link>
        </>}
      </div>}
      <Pagination results={results} />
    </section>
    <Guides occasion={occasion} />
  </main>;
}
