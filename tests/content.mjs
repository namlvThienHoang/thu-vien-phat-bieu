import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync,
  renameSync, rmSync, unlinkSync, writeFileSync,
} from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";
import { scan } from "../scripts/catalog.mjs";

const source = process.cwd();
const root = mkdtempSync(join(tmpdir(), "tvpb-d01-"));
const marker = "NHAP" + randomUUID().replaceAll("-", "");
const npm = process.env.npm_execpath;
const read = file => readFileSync(file, "utf8");
const speech = "content/bai-phat-bieu/bai-thu.mdx";
const guide = "content/huong-dan/doc-thu.mdx";
const video = "content/video/clip-thu.mdx";
const draft = "content/bai-phat-bieu/rieng-tu.mdx";
const photo = "/images/Dip/Cuoi.webp";
const sample = `---
title: Bài kiểm thử
slug: bai-thu
status: published
occasion: dam-cuoi
publishedAt: "2025-01-01"
summary: Tóm tắt kiểm thử
role: dai-dien-nha-trai
durationMinutes: 2
outline: [Chào hai họ]
speechText: |-
  Kính thưa hai họ,

  Xin cảm ơn!
tips: [Thêm tên]
featured: true
---

Lời dẫn **kiểm thử**.
`;
const second = sample.replace("bai-thu", "rieng-tu").replace("Bài kiểm thử", marker)
  .replace("dai-dien-nha-trai", "dai-dien-nha-gai").replace("featured: true", "featured: false")
  .replace("Lời dẫn", marker).replace("Kính thưa", marker);
const privateText = second.replace("status: published", "status: draft");
const howTo = `---
title: Hướng dẫn thử
slug: doc-thu
status: published
occasion: dam-cuoi
publishedAt: "2025-01-02"
summary: Ghi nhớ
relatedSpeechSlugs: [bai-thu, rieng-tu]
---

## Đọc chậm
`;
const clip = `---
title: Clip thử
slug: clip-thu
status: published
occasion: dam-cuoi
publishedAt: "2025-01-02"
durationSeconds: 12
youtubeId: abcdefghi12
---
`;

function checkError(file, contents, field) {
  writeFileSync(file, contents);
  const { errors } = scan();
  assert.ok(errors.some(line => line.includes(file) && line.includes(field)), field + " " + errors.join("\n"));
}
function valid() {
  const result = scan();
  assert.deepEqual(result.errors, []);
  return result;
}

function validationCases() {
  for (const minutes of ["0", "-1", "2.5", '"2"']) {
    checkError(speech, sample.replace("Minutes: 2", "Minutes: " + minutes), "durationMinutes");
  }
  for (const [from, to, field] of [
    ["bai-thu", "sai-ten", "slug"], ["bai-thu", "Sai_Ten", "slug"],
    ["2025-01-01", "2025-02-30", "publishedAt"], ["2025-01-01", "2999-01-01", "publishedAt"],
    ['"2025-01-01"', "2025-01-01", "publishedAt"], ["dai-dien-nha-trai", "chu-tiec", "role"],
  ]) checkError(speech, sample.replace(from, to), field);
  writeFileSync(speech, sample);
  checkError(draft, sample, "trùng");
  writeFileSync(draft, privateText);
  valid();
  console.log("D02 đạt · trùng, tên, lịch, vai trò và bốn kiểu số phút");

  const withCover = src => sample.replace("featured:", `cover: {src: ${src}, alt: Ảnh mới}\nfeatured:`);
  for (const path of ["/images/dip/Cuoi.webp", "/images/Dip/cuoi.webp", "/images/missing.webp", "/images/../Cuoi.webp"]) {
    checkError(speech, withCover(path), "cover.src");
  }
  writeFileSync(speech, withCover("/images/Dip/Khac.webp"));
  assert.equal(valid().published[0].value.cover.alt, "Ảnh mới");
  writeFileSync(speech, sample);
  assert.deepEqual(valid().published[0].value.cover, { src: photo, alt: "Hai gia đình" });
  console.log("D03 đạt · hoa/thường, đường dẫn, đổi ảnh, ảnh và alt mặc định");

  checkError(draft, second.replace("featured: false", "featured: true"), "featured");
  writeFileSync(draft, privateText);
  checkError(guide, howTo.replace("bai-thu", "khong-co"), "relatedSpeechSlugs");
  writeFileSync(guide, howTo);
  const referenced = sample.replace("featured:", "videoSlug: clip-thu\nfeatured:");
  checkError(speech, referenced, "videoSlug");
  checkError(video, clip.replace("youtubeId: abcdefghi12", ""), "youtubeId");
  checkError(video, clip.replace("abcdefghi12", "sai"), "youtubeId");
  for (const seconds of ["0", "-1", "2.5", '"12"']) {
    checkError(video, clip.replace("Seconds: 12", "Seconds: " + seconds), "durationSeconds");
  }
  writeFileSync(video, clip);
  assert.equal(valid().published.find(item => item.file === speech).value.videoSlug, "clip-thu");
  writeFileSync(video, clip.replace("published\n", "draft\n"));
  const after = valid().published.find(item => item.file === speech);
  assert.equal(after.value.videoSlug, undefined);
  assert.equal(after.warnings.length, 1);
  console.log("D04 đạt · nổi bật, tham chiếu, ID, giây, sửa lỗi và ẩn video nháp");
}

async function waitUntil(check, label) {
  for (let i = 0; i < 100; i++) {
    if (await check()) return;
    await delay(250);
  }
  throw new Error("Quá hạn: " + label);
}

async function serve(mode, test) {
  const listener = createServer().listen(0, "127.0.0.1");
  await once(listener, "listening");
  const port = String(listener.address().port);
  await new Promise(resolve => listener.close(resolve));
  const origin = "http://127.0.0.1:" + port;
  const args = mode === "dev" ? ["scripts/dev.mjs"] : ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1"];
  const child = spawn(process.execPath, [...args, "--port", port], {
    stdio: ["ignore", "pipe", "inherit"], detached: process.platform !== "win32",
  });
  let log = "";
  child.stdout.on("data", data => { log = (log + data).slice(-2000); });
  try {
    await waitUntil(async () => {
      if (child.exitCode !== null) throw new Error(log);
      return fetch(origin).then(r => r.ok).catch(() => false);
    }, mode);
    console.log(mode, origin);
    await test(origin);
  } catch (error) {
    console.error(log);
    throw error;
  } finally {
    if (child.exitCode === null) {
      const exited = once(child, "exit");
      if (process.platform === "win32") execFileSync("taskkill.exe", ["/PID", String(child.pid), "/T", "/F"]);
      else process.kill(-child.pid, "SIGTERM");
      await exited;
    }
  }
}

async function devCases(origin) {
  const fetchText = async path => {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    return response.text();
  };
  const editor = () => fetchText("/bien-tap");
  const first = "content/huong-dan/nhap-moi.mdx";
  const renamed = "content/huong-dan/da-doi.mdx";
  writeFileSync(first, "---\nslug: nhap-moi\nstatus: draft\n---\n");
  await waitUntil(async () => (await editor()).includes(first), "thêm nháp");
  assert.match(await editor(), /summary —/);
  renameSync(first, renamed);
  await waitUntil(async () => (await editor()).includes(renamed), "đổi tên");
  assert.ok(!(await editor()).includes(first));
  writeFileSync(renamed, "---\nslug: [\nstatus: draft\n---\n");
  await waitUntil(async () => (await editor()).includes("YAML —"), "YAML hỏng");
  writeFileSync(renamed, "---\nslug: da-doi\n---\n");
  await waitUntil(async () => (await editor()).includes("status —"), "thiếu trạng thái");
  unlinkSync(renamed);
  await waitUntil(async () => !(await editor()).includes(renamed), "xóa nháp");
  writeFileSync("content/huong-dan/loi-mdx.mdx", howTo.replace("doc-thu", "loi-mdx")
    .replace("published\n", "draft\n") + "<ChuaDong>");
  await waitUntil(async () => (await editor()).includes("MDX —"), "MDX hỏng");
  const preview = await fetchText("/bien-tap?xem=bai-phat-bieu/rieng-tu");
  assert.ok(preview.includes(marker));
  assert.ok(preview.includes("<strong>kiểm thử</strong>"));
  console.log("D01 đạt trên dev · thêm, đổi tên, sửa YAML, thiếu status, xóa, MDX lỗi, xem nháp");
  writeFileSync(speech, sample.replace("featured: true", "featured: false").replace("featured:", "videoSlug: clip-thu\nfeatured:"));
  writeFileSync(draft, second.replace("featured: false", "featured: true"));
  await waitUntil(async () => (await fetchText("/bai-phat-bieu")).includes(marker), "xuất bản");
  assert.ok((await fetchText("/huong-dan/doc-thu")).includes("/bai-phat-bieu/rieng-tu"));
  assert.ok((await fetchText("/bai-phat-bieu/rieng-tu")).includes("Đại diện nhà gái"));
}

async function production(origin, published) {
  const routes = ["/", "/bai-phat-bieu", "/dip/dam-cuoi", "/dip/cuoc-hop", "/dip/buoi-tiec",
    "/video", "/bai-phat-bieu/bai-thu", "/huong-dan/doc-thu", "/sitemap.xml",
    "/bai-phat-bieu/rieng-tu", "/bien-tap", "/bien-tap?xem=bai-phat-bieu/rieng-tu", "/huong-dan/loi-mdx"];
  const browser = await chromium.launch({ channel: "chrome" });
  const leaks = [];
  let responses = 0;
  try {
    const page = await browser.newPage();
    await page.route("**/*", async route => {
      const response = await route.fetch({ maxRetries: 2 });
      responses++;
      if ((await response.body()).includes(marker)) leaks.push(response.url());
      await route.fulfill({ response });
    });
    for (const route of routes) {
      const privateRoute = route.startsWith("/bien-tap") || route.endsWith("/loi-mdx") ||
        (!published && route === "/bai-phat-bieu/rieng-tu");
      const url = origin + route;
      const response = await page.goto(url, { waitUntil: "networkidle" });
      assert.equal(response.status(), privateRoute ? 404 : 200, route);
      const html = await response.text();
      if (!published) {
        assert.ok(!html.includes(marker), route);
        assert.ok(!(await page.locator("head").innerHTML()).includes(marker), "metadata " + route);
      }
      if (["/", "/bai-phat-bieu", "/dip/dam-cuoi", "/huong-dan/doc-thu", "/sitemap.xml"].includes(route)) {
        assert.equal(html.includes("/bai-phat-bieu/rieng-tu"), published, route);
      }
      if (route === "/bai-phat-bieu") {
        assert.equal(html.includes("Đại diện nhà gái"), published);
        assert.equal(html.includes("Hai gia đình"), true);
      }
      if (route === "/bai-phat-bieu/bai-thu") {
        assert.ok(html.includes("<strong>kiểm thử</strong>"));
        assert.ok(!html.includes("clip-thu"));
      }
      if (route === "/bai-phat-bieu/rieng-tu" && published) assert.ok(html.includes(marker));
      if (!published && route !== "/sitemap.xml") {
        const rsc = await fetch(url, { headers: { RSC: "1" } });
        const body = await rsc.text();
        assert.ok(!body.includes(marker), "RSC " + route);
        if (!privateRoute) assert.match(rsc.headers.get("content-type"), /text\/x-component/);
      }
    }
    await page.unrouteAll({ behavior: "wait" });
    if (!published) assert.deepEqual(leaks, []);
    console.log("Chrome", browser.version(), routes.length, "URL,", responses, "phản hồi");
  } finally {
    await browser.close();
  }
}

function build() {
  execFileSync(process.execPath, [npm, "run", "build"], { stdio: "inherit" });
}

try {
  for (const file of ["app", "components", "lib", "scripts", "content/site", "package.json", "package-lock.json",
    "tsconfig.json", "mdx-components.tsx", "next.config.mjs", "postcss.config.mjs"]) {
    cpSync(file, join(root, file), { recursive: true });
  }
  process.chdir(root);
  for (const dir of ["content/bai-phat-bieu", "content/huong-dan", "content/video", "public/images/Dip"]) {
    mkdirSync(dir, { recursive: true });
  }
  const site = "content/site/dam-cuoi.mdx";
  writeFileSync(site, read(site).replace(/^image:.+$/m, "image: {src: " + photo + ", alt: Hai gia đình}"));
  const pixel = Buffer.from("UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA", "base64");
  for (const name of ["Cuoi", "Khac"]) writeFileSync("public/images/Dip/" + name + ".webp", pixel);
  validationCases();
  execFileSync(process.execPath, [npm, "ci", "--prefer-offline", "--no-fund", "--no-audit"], { stdio: "inherit" });
  await serve("dev", devCases);
  build();
  await serve("start", origin => production(origin, true));
  writeFileSync(draft, privateText);
  await serve("dev", async origin => {
    assert.ok((await (await fetch(origin + "/bien-tap?xem=bai-phat-bieu/rieng-tu")).text()).includes(marker));
    assert.ok(!(await (await fetch(origin + "/")).text()).includes(marker));
  });
  build();
  assert.ok(!existsSync("generated/drafts"));
  assert.ok(!read("generated/public.ts").includes("rieng-tu"));
  const files = readdirSync(".next/static", { recursive: true }).filter(name => name.endsWith(".js"));
  assert.ok(files.length > 0);
  for (const file of files) assert.ok(!read(join(".next/static", file)).includes(marker), file);
  await serve("start", origin => production(origin, false));
  console.log("D05 đạt ·", marker, files.length, "JS, HTML, RSC, metadata, sitemap, 404");
  console.log("D06 đạt · bai-thu + rieng-tu → bai-thu, kiểm danh sách, nổi bật, vai trò, liên kết, chi tiết");
} finally {
  process.chdir(source);
  if (dirname(resolve(root)) === resolve(tmpdir()) && root.startsWith(join(tmpdir(), "tvpb-d01-"))) {
    rmSync(root, { recursive: true, force: true, maxRetries: 5 });
  }
}
