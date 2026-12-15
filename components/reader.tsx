import Link from "next/link";
import { List } from "lucide-react";
import { Artwork, Breadcrumb, Meta } from "./library";
import { CopySpeech } from "./copy-speech";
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
  return <main id="main" className="shell inner-main">
    <Breadcrumb items={[
      draft ? { label: "Biên tập", href: "/bien-tap" } : { label: occasion.name, href: "/dip/" + occasion.slug },
      { label: isSpeech ? item.roleLabel : "Hướng dẫn" },
    ]} />
    <div className="page-banner">
      <Artwork kind={occasion.slug} media={occasion.banner ?? item.cover} banner />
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
  return <div className="reader">
    <aside><nav aria-label="Mục lục">
      <h2><List size={20} />Mục lục</h2>
      <ol>{sections.map(([id, name]) => <li key={id}><Link href={`#${id}`}>{name}</Link></li>)}</ol>
    </nav></aside>
    <article>
      <section id="loi-dan"><h2>Lời dẫn</h2><Intro /></section>
      <section id="dan-y"><h2>Dàn ý</h2><ul>{outline.map((line, i) => <li key={i}>{line}</li>)}</ul></section>
      <section id="loi-mau">
        <h2>Lời phát biểu mẫu</h2>
        <CopySpeech text={speechText} />
        <p className="speech">{speechText}</p>
      </section>
      <section id="ca-nhan-hoa"><h2>Gợi ý cá nhân hóa</h2>{tips.map((tip, i) => <p key={i}>{tip}</p>)}</section>
      {item.videoSlug && <Link className="text-link" href={`/video#${item.videoSlug}`}>Xem video</Link>}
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
