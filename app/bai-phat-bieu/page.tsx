import { Listing } from "@/components/listing";
import type { Query } from "@/lib/content/listing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/bai-phat-bieu", "Bài phát biểu mẫu",
  "Tìm bài phát biểu cho cuộc họp, buổi tiệc hoặc đám cưới theo vai trò và thời lượng.");

export default async function SamplesPage({ searchParams }: { searchParams: Promise<Query> }) {
  return <Listing query={await searchParams} />;
}
