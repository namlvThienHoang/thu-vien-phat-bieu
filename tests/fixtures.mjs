import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { stringify } from "yaml";

export const filteredPath = "/dip/dam-cuoi?role=dai-dien-nha-gai&duration=medium";
export const speechPath = "/bai-phat-bieu/thu-nha-gai-01";
export const exampleText = `Kính thưa ông bà, cô bác cùng hai gia đình,

Thay mặt gia đình nhà gái, tôi xin cảm ơn mọi người đã đến chung vui với hai con.

Chúc hai con luôn biết lắng nghe nhau và cùng vun vén cho mái ấm của mình.`;

const titles = [
  "Lời chào hai họ trong lễ thành hôn", "Đón gia đình nhà trai", "Lời chúc khi trao dâu",
  "Cảm ơn khách phương xa", "Lời gửi gắm đôi trẻ", "Chào mừng hai gia đình",
  "Lời nhắn nhủ của người mẹ", "Gửi lời cảm ơn thông gia", "Chúc mừng trong tiệc cưới",
  "Lời dặn của người cha", "Lời chúc đầu tiệc", "Cảm ơn họ hàng hai bên",
  "Lời kết buổi lễ",
];

export function writeFixtures(root) {
  function save(kind, fields, body) {
    const dir = join(root, "content", kind);
    mkdirSync(dir, { recursive: true });
    const data = { status: "published", publishedAt: "2025-01-01", occasion: "dam-cuoi", ...fields };
    const yaml = stringify(data, { defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN", lineWidth: 0 });
    writeFileSync(join(dir, fields.slug + ".mdx"), "---\n" + yaml + "---\n\n" + body + "\n");
  }
  function speech(fields) {
    save("bai-phat-bieu", {
      role: "dai-dien-nha-gai", durationMinutes: 3,
      summary: "Lời thưa gửi hai gia đình, cảm ơn khách mời và chúc phúc cho đôi trẻ.",
      outline: ["Chào hai gia đình.", "Cảm ơn khách mời.", "Chúc phúc cho hai con."],
      speechText: exampleText, tips: ["Thay lời chào cho phù hợp với những người có mặt."],
      ...fields,
    }, "Đây là dữ liệu thử biệt lập để kiểm bố cục, thời lượng và thao tác sao chép.");
  }
  titles.forEach((title, i) => speech({
    slug: "thu-nha-gai-" + String(i + 1).padStart(2, "0"), title,
    durationMinutes: [3, 5, 4][i % 3], publishedAt: i < 2 ? "2025-02-01" : "2025-01-01",
  }));
  speech({ slug: "thu-nha-trai", title: "Đại diện nhà trai chào hai họ",
    role: "dai-dien-nha-trai", durationMinutes: 2, featured: true,
    speechText: "Thay mặt gia đình nhà trai, tôi xin gửi lời chào tới hai họ." });
  speech({ slug: "thu-hop", title: "Mở đầu cuộc họp", occasion: "cuoc-hop",
    role: "nguoi-chu-tri", durationMinutes: 6, summary: "Giới thiệu nội dung họp.",
    outline: ["Chào mọi người.", "Nêu chủ đề."], speechText: "Xin chào cả nhóm. Hôm nay chúng ta cùng trao đổi kế hoạch tháng tới." });
  speech({ slug: "thu-nhap", title: "Bản nháp cách ly", role: "co-dau-chu-re", status: "draft" });
  save("huong-dan", { slug: "thu-le-cuoi", title: "Tập nói trước lễ cưới", summary: "Chuẩn bị cách chào hai họ.",
    relatedSpeechSlugs: ["thu-nha-gai-01", "thu-nhap"] }, "## Lời chào\n\nChọn cách xưng hô trước khi đọc thử.");
  save("huong-dan", { slug: "thu-buoi-tiec", occasion: "buoi-tiec",
    title: "Cách nâng ly", summary: "Tập lời cảm ơn." }, "## Mở lời\n\nGửi lời cảm ơn tới khách mời.");
}
