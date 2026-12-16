import Link from "next/link";
import { List } from "lucide-react";
import { Artwork, Breadcrumb, Meta } from "./library";
import { CopySpeech } from "./copy-speech";
import { VideoPlayer } from "./video-player";
import { catalog, site } from "@/generated/public";
import type { Guide, Speech } from "@/lib/content/types";

const sections = [
  ["loi-dan", "Lời dẫn"],
  ["dan-y", "Dàn ý"],
  ["loi-mau", "Lời phát biểu mẫu"],
  ["ca-nhan-hoa", "Gợi ý cá nhân hóa"],
];

export async function Reader({ item }: { item: Speech | Guide }) {
  const occasion = site.occasions.find(o => o.slug === item.occasion)!;
  const isSpeech = "role" in item;
  const draft = item.status === "draft";
  const cover = isSpeech ? item.cover : occasion.banner ?? item.cover;
  const usePhotoLayout = cover && "src" in cover && (isSpeech || !occasion.banner);
  return <main id="main" className="shell inner-main">
    <Breadcrumb items={[
      draft ? { label: "Biên tập", href: "/bien-tap" } : { label: occasion.name, href: "/dip/" + occasion.slug },
      { label: isSpeech ? item.roleLabel : "Hướng dẫn" },
    ]} />
    <div className={usePhotoLayout ? "page-banner page-banner-photo" : "page-banner"}>
      <Artwork kind={occasion.slug} media={cover} banner={!usePhotoLayout} />
      <div className="banner-copy">
        <p className="kicker">{isSpeech ? "Bài mẫu" : "Hướng dẫn"}{draft && " · Bản nháp nội bộ"}</p>
        <h1>{item.title}</h1>
        {isSpeech && <Meta sample={item} />}
      </div>
    </div>
    {isSpeech ? <SpeechBody item={item} /> : <GuideBody item={item} />}
  </main>;
}

async function SpeechBody({ item }: { item: Speech }) {
  const { default: Intro, outline, speechText, tips } = await item.load();
  const guides = catalog.guides.filter(guide => guide.occasion === item.occasion);
  const video = catalog.videos.find(clip => clip.slug === item.videoSlug);
  return <div className="reader">
    <aside><nav aria-label="Mục lục">
      <h2><List size={20} />Mục lục</h2>
      <ol>{sections.map(([id, name]) => <li key={id}><Link href={`#${id}`}>{name}</Link></li>)}</ol>
      {video && <Link className="text-link" href="#video">Xem video</Link>}
    </nav></aside>
    <article>
      <section id="loi-dan" tabIndex={-1}><h2>Lời dẫn</h2><Intro /></section>
      <section id="dan-y" tabIndex={-1}><h2>Dàn ý</h2><ul>{outline.map((line, i) => <li key={i}>{line}</li>)}</ul></section>
      <section id="loi-mau" tabIndex={-1}>
        <h2>Lời phát biểu mẫu</h2>
        <CopySpeech key={item.slug} text={speechText} />
        <p id="speech-text" className="speech">{speechText}</p>
      </section>
      <section id="ca-nhan-hoa" tabIndex={-1}><h2>Gợi ý cá nhân hóa</h2>{tips.map((tip, i) => <p key={i}>{tip}</p>)}</section>
      {video && <section id="video" tabIndex={-1}>
        <VideoPlayer video={video} />
        <Link className="text-link" href={`/video#${video.slug}`}>Mở trong thư viện video</Link>
      </section>}
      {guides.length > 0 && <section>
        <h2>Hướng dẫn cùng dịp</h2>
        {guides.map(guide => <Link className="text-link" key={guide.slug} href={`/huong-dan/${guide.slug}`}>{guide.title}</Link>)}
      </section>}
    </article>
  </div>;
}

async function GuideBody({ item }: { item: Guide }) {
  const { default: Body } = await item.load();
  const related = catalog.speeches.filter(speech => item.relatedSpeechSlugs.includes(speech.slug));
  return <article className="guide">
    <Body />
    {related.map(speech =>
      <Link className="text-link" key={speech.slug} href={`/bai-phat-bieu/${speech.slug}`}>{speech.title}</Link>
    )}
  </article>;
}
