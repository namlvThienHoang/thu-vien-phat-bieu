import { notFound } from "next/navigation";
import { Listing } from "@/components/listing";
import type { Query } from "@/lib/content/listing";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/generated/public";

const { occasions } = site;

type Props = { params: Promise<{ occasion: string }>; searchParams: Promise<Query> };
export function generateStaticParams() { return occasions.map(o => ({ occasion: o.slug })); }
async function getOccasion({params}: Props) {
  const { occasion } = await params;
  return occasions.find(o => o.slug === occasion) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await getOccasion(props);
  return pageMetadata("/dip/" + item.slug, item.name, item.description, item.banner ?? item.image);
}
export default async function OccasionPage(props: Props) {
  return <Listing occasion={await getOccasion(props)} query={await props.searchParams} />;
}
