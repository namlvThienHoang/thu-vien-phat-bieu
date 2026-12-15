import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Reader } from "@/components/reader";

type Props = { searchParams: Promise<{ xem?: string }> };

export default async function Editor({ searchParams }: Props) {
  if (process.env.NODE_ENV !== "development") notFound();
  const host = (await headers()).get("host") ?? "";
  if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host)) notFound();

  const { reports, blockers, catalog } = await import("@/generated/dev");
  const { xem } = await searchParams;
  if (xem) {
    const sample = catalog.speeches.find(item => "bai-phat-bieu/" + item.slug === xem);
    const guide = catalog.guides.find(item => "huong-dan/" + item.slug === xem);
    if (sample || guide) return <Reader item={sample ?? guide!} />;
    const video = catalog.videos.find(item => "video/" + item.slug === xem);
    if (!video) notFound();
    const { default: Transcript } = await video.load();
    return <main id="main" className="shell inner-main">
      <Link className="text-link" href="/bien-tap">Về danh sách biên tập</Link>
      <article className="guide"><h1>{video.title}</h1><p>{video.description}</p><Transcript /></article>
    </main>;
  }

  return <main id="main" className="shell inner-main editor">
    <h1>Biên tập nội dung</h1>
    <p>Chỉ đọc trên máy này. Sửa tệp MDX, lưu rồi tải lại để kiểm tra.</p>
    {blockers.length > 0 && <div role="alert">
      <h2>Lỗi chặn xuất bản</h2>
      {blockers.map((line, i) => <p key={i}>{line}</p>)}
    </div>}
    {reports.map(report => {
      const draft = report.status === "draft";
      const url = draft ? "/bien-tap?xem=" + report.key : "/" + report.key;
      return <section key={report.file}>
        <p className="kicker">{report.status}</p>
        <h2>{report.file}</h2>
        {report.errors.map((line, i) => <p className="issue" key={i}>{line}</p>)}
        {report.warnings.map((line, i) => <p key={i}>{line}</p>)}
        {report.source !== undefined && <details><summary>Xem văn bản nguồn</summary><pre>{report.source}</pre></details>}
        {report.key && <Link className="text-link" href={!draft && report.key.startsWith("video/") ? "/video" : url}>
          {draft ? "Xem nháp" : "Mở bản công khai"}
        </Link>}
      </section>;
    })}
  </main>;
}
