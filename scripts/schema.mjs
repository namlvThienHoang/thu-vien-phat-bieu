import { readdirSync } from "node:fs";
import { join } from "node:path";
import { parse, parseDocument } from "yaml";
import matter from "gray-matter";
import { z } from "zod";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";

const roles = {
  "cuoc-hop": { "nguoi-chu-tri": "Người chủ trì" },
  "buoi-tiec": { "chu-tiec": "Chủ tiệc" },
  "dam-cuoi": {
    "dai-dien-nha-trai": "Đại diện nhà trai",
    "dai-dien-nha-gai": "Đại diện nhà gái",
    "co-dau-chu-re": "Cô dâu chú rể",
  },
};
export const occasions = Object.keys(roles);
const parser = unified().use(remarkParse).use(remarkMdx);
const text = z.string().refine(value => value.trim().length > 0, "Cần nhập nội dung");
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Dùng chữ thường không dấu, số và gạch ngang");
const integer = z.number({ error: "Nhập số nguyên dương, bỏ dấu nháy" })
  .int("Nhập số nguyên").positive("Nhập số lớn hơn 0");
const date = z.iso.date("Dùng ngày có thật theo YYYY-MM-DD");
const occasion = z.enum(occasions);
const image = z.strictObject({
  src: text,
  alt: z.string(),
  decorative: z.boolean().optional(),
}).superRefine(({ src, alt, decorative }, ctx) => {
  if (!decorative && !alt.trim()) {
    ctx.addIssue({ code: "custom", path: ["alt"], message: "Nhập mô tả ảnh hoặc đánh dấu decorative: true" });
  }
  if (!isMediaFile(src)) {
    ctx.addIssue({ code: "custom", path: ["src"], message: "Kiểm tra đường dẫn /images/, đuôi ảnh và hoa/thường từng thư mục" });
  }
});

function isMediaFile(src) {
  if (!src.startsWith("/images/") || !/\.(webp|png|jpe?g|avif)$/i.test(src)) return false;
  let parent = "public";
  const segments = src.slice(1).split("/");
  for (const [i, name] of segments.entries()) {
    if (!name || name.includes("\\") || name === "." || name === "..") return false;
    let entry;
    try {
      entry = readdirSync(parent, { withFileTypes: true }).find(item => item.name === name);
    } catch {
      return false;
    }
    if (i === segments.length - 1) return entry?.isFile() === true;
    if (!entry?.isDirectory()) return false;
    parent = join(parent, name);
  }
  return false;
}

const common = {
  title: text, slug, status: z.enum(["draft", "published"]), occasion,
  publishedAt: date, updatedAt: date.optional(),
};
const lines = z.array(text).min(1, "Thêm ít nhất một dòng");
export const schemas = {
  "bai-phat-bieu": z.strictObject({
    ...common, summary: text, role: slug, durationMinutes: integer,
    outline: lines, speechText: text, tips: lines, featured: z.boolean().default(false),
    cover: image.optional(), videoSlug: slug.optional(),
  }),
  "huong-dan": z.strictObject({
    ...common, summary: text, cover: image.optional(), relatedSpeechSlugs: z.array(slug).default([]),
  }),
  video: z.strictObject({
    ...common, youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/, "Nhập ID YouTube gồm 11 ký tự"),
    durationSeconds: integer, description: text.optional(), poster: image.optional(),
  }),
};

const banner = z.strictObject({ title: text, description: text, image: image.optional() });
export const siteSchemas = {
  home: z.strictObject({ hero: banner.extend({ emphasis: text }) }),
  video: z.strictObject({ banner }),
  occasion: z.strictObject({
    slug: occasion, name: text, description: text,
    image: z.union([image, z.strictObject({ placeholder: occasion })]),
    banner: image.optional(),
  }),
};

export function frontmatter(source) {
  const normalized = source.replace(/^\uFEFF/, "").replaceAll("\r\n", "\n");
  if (!/^---\n[\s\S]*?\n---(?:\n|$)/.test(normalized)) {
    throw new Error("Đặt YAML giữa hai dòng ---");
  }
  const result = matter(normalized, { engines: { yaml: input => parse(input) } });
  if (!result.data || typeof result.data !== "object" || Array.isArray(result.data)) {
    throw new Error("Nhập các cặp trường và giá trị YAML");
  }
  return result;
}

export function validate(schema, raw, errors) {
  const result = schema.safeParse(raw);
  if (result.success) return result.data;
  for (const issue of result.error.issues) {
    const field = issue.path.join(".") || "frontmatter";
    const message = issue.input === undefined && raw[issue.path[0]] === undefined && issue.path.length
      ? "Bổ sung trường bắt buộc" : issue.message;
    errors.push(field + " — " + message);
  }
}

export function inspectEntry(entry, parsed) {
  const { data, content, matter: yaml } = parsed;
  const { errors, kind, name } = entry;
  const value = validate(schemas[kind], data, errors);
  if (data.slug !== name) errors.push("slug — sửa cho khớp tên tệp " + name);
  if (data.role && occasions.includes(data.occasion)) {
    const choices = roles[data.occasion];
    if (!Object.hasOwn(choices, data.role)) errors.push("role — chọn " + Object.keys(choices).join(", "));
    else if (value) value.roleLabel = choices[data.role];
  }
  const doc = parseDocument(yaml);
  for (const field of ["publishedAt", "updatedAt"]) {
    if (typeof data[field] === "string" && !["QUOTE_SINGLE", "QUOTE_DOUBLE"].includes(doc.get(field, true)?.type)) {
      errors.push(field + " — đặt ngày trong dấu nháy");
    }
  }
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
  if (data.status === "published" && data.publishedAt > today) errors.push("publishedAt — ngày tương lai cần giữ ở draft");
  if (data.updatedAt < data.publishedAt) errors.push("updatedAt — chọn ngày từ ngày đăng trở đi");
  if (kind !== "video" && !content.trim()) errors.push("MDX — bổ sung thân bài");
  try {
    const tree = parser.parse(content);
    // Nháp chứa mã thực thi được xem ở dạng nguồn để tránh chạy mã trong trang biên tập.
    if (data.status === "draft" && tree.children.some(node => node.type === "mdxjsEsm")) {
      entry.sourceOnly = true;
    }
  } catch (error) {
    errors.push("MDX — " + error.message);
  }
  return value;
}
