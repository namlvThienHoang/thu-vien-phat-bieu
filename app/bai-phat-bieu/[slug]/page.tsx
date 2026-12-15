import { notFound } from "next/navigation";
import Link from "next/link";
import { List } from "lucide-react";
import { Artwork, Breadcrumb, Meta } from "@/components/library";
import { CopySpeech } from "@/components/copy-speech";
import { sample } from "@/lib/prototype";

const sections = [["loi-dan","Lời dẫn"], ["dan-y","Dàn ý"], ["loi-mau","Lời phát biểu mẫu"], ["ca-nhan-hoa","Gợi ý cá nhân hóa"]] as const;
export const metadata = { title: sample.title };
export function generateStaticParams() { return [{slug: sample.slug}]; }

export default async function SamplePage({ params }: { params: Promise<{slug: string}> }) {
  if ((await params).slug !== sample.slug) notFound();
  return <main id="main" className="shell inner-main">
    <Breadcrumb items={[{label:"Đám cưới",href:"/dip/dam-cuoi"},{label:sample.role}]} />
    <div className="page-banner"><Artwork kind="dam-cuoi" banner /><div className="banner-copy"><p className="kicker">Bài mẫu · Minh họa nội bộ</p><h1>{sample.title}</h1><Meta /></div></div>
    <div className="reader"><aside><nav aria-label="Mục lục"><h2><List size={20} />Mục lục</h2><ol>{sections.map(([id, name]) => <li key={id}><Link href={`#${id}`}>{name}</Link></li>)}</ol></nav></aside>
      <article><section id="loi-dan"><h2>Lời dẫn</h2><p>{sample.intro}</p></section>
        <section id="dan-y"><h2>Dàn ý</h2><ul>{sample.outline.map(line => <li key={line}>{line}</li>)}</ul></section>
        <section id="loi-mau"><h2>Lời phát biểu mẫu</h2><CopySpeech text={sample.speechText} /><p className="speech">{sample.speechText}</p></section>
        <section id="ca-nhan-hoa"><h2>Gợi ý cá nhân hóa</h2><p>{sample.tip}</p></section>
      </article>
    </div>
  </main>;
}
