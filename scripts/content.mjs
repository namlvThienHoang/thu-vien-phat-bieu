import { mkdirSync, readFileSync, renameSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { createHash, randomUUID } from "node:crypto";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { scan } from "./catalog.mjs";

function writeAtomic(file, contents) {
  if (existsSync(file) && readFileSync(file, "utf8") === contents) return;
  const tmp = file + "." + randomUUID() + ".tmp";
  writeFileSync(tmp, contents);
  renameSync(tmp, file);
}

const groups = { "bai-phat-bieu": "speeches", "huong-dan": "guides", video: "videos" };
const preamble = `import "server-only";
import type { Catalog, Report, Site } from "@/lib/content/types";
`;

// Mỗi bản chụp cố định cùng nội dung đã kiểm để dev không đọc tệp đang viết dở.
function moduleFor(entries, folder) {
  const lists = { speeches: [], guides: [], videos: [] };
  mkdirSync("generated/" + folder, { recursive: true });
  for (const entry of entries) {
    const { outline, speechText, tips, ...card } = entry.value;
    const hash = createHash("sha256").update(entry.source).digest("hex");
    const path = folder + "/" + hash;
    writeAtomic("generated/" + path + ".mdx", entry.source);
    const details = `export { default } from "./${hash}.mdx";\n` +
      (speechText ? `export const { outline, speechText, tips } = ${JSON.stringify({ outline, speechText, tips })};\n` : "");
    writeAtomic("generated/" + path + ".ts", details);
    lists[groups[entry.kind]].push(`{ ...${JSON.stringify(card)}, load: () => import("./${path}") }`);
  }
  return "export const catalog: Catalog = {\n" +
    Object.entries(lists).map(([key, items]) => key + ": [" + items.join(",\n") + "]").join(",\n") + "\n};\n";
}

function editor(result) {
  const drafts = result.entries.filter(item => item.status === "draft" && !item.errors.length && !item.sourceOnly);
  const reports = result.entries.map(item => ({
    file: item.file, status: item.status, errors: item.errors, warnings: item.warnings,
    source: item.errors.length || item.sourceOnly ? item.source : undefined,
    key: item.value && !item.errors.length && !item.sourceOnly ? item.kind + "/" + item.slug : undefined,
  }));
  return preamble + moduleFor(drafts, "drafts") +
    "export const reports: Report[] = " + JSON.stringify(reports) + ";\n" +
    "export const blockers: string[] = " + JSON.stringify(result.errors) + ";\n";
}

export function run(mode) {
  const result = scan();
  const { entries, errors, site, published, current, added, removed } = result;
  for (const item of entries) {
    console.log(item.status, item.file);
    for (const warning of item.warnings) console.warn("  ⚠", warning);
    if (item.status !== "published") for (const issue of item.errors) console.log("  ·", issue);
  }
  for (const error of errors) console.error("Lỗi xuất bản", error);
  for (const file of added) console.log("+", file);
  for (const file of removed) console.log("-", file, entries.find(item => item.file === file)?.status ?? "đã xóa");
  console.log("Công khai hợp lệ:", current.length, "· Lỗi chặn:", errors.length);
  if (mode === "status" || mode === "check") return !errors.length;

  mkdirSync("generated", { recursive: true });
  if (mode === "dev") writeAtomic("generated/dev.ts", editor(result));
  if (mode === "build" || !existsSync("generated/dev.ts")) {
    writeAtomic("generated/dev.ts", preamble +
      "export const catalog: Catalog = { speeches: [], guides: [], videos: [] };\n" +
      "export const reports: Report[] = [];\nexport const blockers: string[] = [];\n");
  }
  if (mode === "build") {
    for (const folder of ["generated/drafts", "generated/entries"]) {
      rmSync(folder, { recursive: true, force: true });
    }
  }
  if (errors.length && mode !== "dev") return false;
  if (site.occasions.length !== 3 || !site.hero || !site.banner) return false;
  writeAtomic("generated/public.ts", preamble +
    "export const site: Site = " + JSON.stringify(site) + ";\n" + moduleFor(published, "entries"));
  if (!errors.length) writeAtomic("generated/published.json", JSON.stringify(current));
  return !errors.length;
}

if (resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!run(process.argv[2])) process.exitCode = 1;
}
