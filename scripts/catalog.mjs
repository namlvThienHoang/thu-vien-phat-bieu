import { existsSync, readdirSync, readFileSync } from "node:fs";
import { frontmatter, inspectEntry, occasions, schemas, siteSchemas, validate } from "./schema.mjs";

function readSite() {
  const site = { occasions: [] };
  const errors = [];
  for (const key of ["home", "video", ...occasions]) {
    const file = "content/site/" + key + ".mdx";
    const issues = [];
    try {
      const { data } = frontmatter(readFileSync(file, "utf8"));
      const value = validate(siteSchemas[key] ?? siteSchemas.occasion, data, issues);
      if (value && occasions.includes(key)) {
        if (value.slug !== key) issues.push("slug — sửa thành " + key);
        site.occasions.push(value);
      } else if (value) Object.assign(site, value);
    } catch (error) {
      issues.push(error.message);
    }
    errors.push(...issues.map(error => file + " — " + error));
  }
  return { site, errors };
}

function readEntry(kind, filename) {
  const file = "content/" + kind + "/" + filename;
  const source = readFileSync(file, "utf8");
  const name = filename.slice(0, -4);
  const entry = { kind, name, file, status: "cách ly", source, errors: [], warnings: [] };
  try {
    const parsed = frontmatter(source);
    const { status, slug } = parsed.data;
    if (["published", "draft"].includes(status)) entry.status = status;
    if (typeof slug === "string") entry.slug = slug;
    entry.value = inspectEntry(entry, parsed);
  } catch (error) {
    entry.errors.push("YAML — " + error.message);
  }
  return entry;
}

function checkReferences(entry, entries) {
  const { value } = entry;
  if (!value) return;
  function visible(kind, slug, field) {
    const target = entries.find(item => item.kind === kind && item.name === slug && item.slug === slug);
    if (!target || target.status === "cách ly") {
      entry.errors.push(field + " — kiểm tra tệp đích " + slug);
      return false;
    }
    if (target.status === "draft") {
      entry.warnings.push(field + " — ẩn liên kết đến nháp " + slug);
      return false;
    }
    if (kind === "video" && target.value?.occasion !== value.occasion) {
      entry.errors.push(field + " — chọn video cùng dịp");
      return false;
    }
    return true;
  }
  if (value.videoSlug && !visible("video", value.videoSlug, "videoSlug")) delete value.videoSlug;
  if (value.relatedSpeechSlugs) {
    value.relatedSpeechSlugs = value.relatedSpeechSlugs.filter(slug => visible("bai-phat-bieu", slug, "relatedSpeechSlugs"));
  }
}

export function scan() {
  const { site, errors } = readSite();
  const entries = [];
  for (const kind of Object.keys(schemas)) {
    const dir = "content/" + kind;
    if (!existsSync(dir)) continue;
    for (const name of readdirSync(dir).sort()) {
      if (name.endsWith(".mdx")) entries.push(readEntry(kind, name));
    }
  }
  const previous = existsSync("generated/published.json")
    ? JSON.parse(readFileSync("generated/published.json", "utf8")) : [];
  const featured = entries.filter(item => item.status === "published" && item.value?.featured);
  for (const entry of entries) {
    const { kind, value, slug, file, status } = entry;
    const duplicate = entries.find(other => other.kind === kind && other !== entry && slug && other.slug === slug);
    if (duplicate) entry.errors.push("slug — chọn mã khác, trùng với " + duplicate.file);
    if (featured.length > 1 && featured.includes(entry)) entry.errors.push("featured — chỉ chọn một bài nổi bật");
    checkReferences(entry, entries);
    const fallback = site.occasions.find(o => o.slug === value?.occasion)?.image;
    if (value && kind === "video") value.poster ??= fallback;
    else if (value) value.cover ??= fallback;
    const wasPublic = previous.includes(file);
    if (status === "cách ly" && wasPublic) entry.errors.push("status — khôi phục published hoặc rút bài bằng draft");
    if (status === "published" || (status === "cách ly" && wasPublic)) {
      errors.push(...entry.errors.map(error => file + " — " + error));
    }
  }
  const published = entries.filter(item => item.status === "published" && !item.errors.length);
  published.sort((a,b) => b.value.publishedAt.localeCompare(a.value.publishedAt) || a.slug.localeCompare(b.slug));
  const current = published.map(item => item.file);
  const added = current.filter(file => !previous.includes(file));
  const removed = previous.filter(file => !current.includes(file));
  return { site, entries, errors, published, current, added, removed };
}
