import { notFound } from "next/navigation";
import { Listing } from "@/components/library";
import { site } from "@/generated/public";

const { occasions } = site;

type Props = { params: Promise<{ occasion: string }> };
export function generateStaticParams() { return occasions.map(o => ({ occasion: o.slug })); }
async function getOccasion({params}: Props) {
  const { occasion } = await params;
  return occasions.find(o => o.slug === occasion) ?? notFound();
}
export async function generateMetadata(props: Props) { return { title: (await getOccasion(props)).name }; }
export default async function OccasionPage(props: Props) { return <Listing occasion={await getOccasion(props)} />; }
