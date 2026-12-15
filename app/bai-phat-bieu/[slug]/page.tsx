import { notFound } from "next/navigation";
import { Reader } from "@/components/reader";
import { pageMetadata } from "@/lib/metadata";
import { catalog } from "@/generated/public";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return catalog.speeches.map(({ slug }) => ({ slug }));
}

async function getItem({ params }: Props) {
  const { slug } = await params;
  return catalog.speeches.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const item = await getItem(props);
  return pageMetadata("/bai-phat-bieu/" + item.slug, item.title, item.summary, item.cover);
}

export default async function Page(props: Props) {
  return <Reader item={await getItem(props)} />;
}
