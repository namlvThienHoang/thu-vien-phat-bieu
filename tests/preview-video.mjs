import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { setTimeout as wait } from "node:timers/promises";

const testing = process.argv.includes("--test");
const probe = createServer();
probe.listen(testing ? 0 : Number(process.env.VIDEO_PORT ?? 3501), "127.0.0.1");
await once(probe, "listening");
const port = String(probe.address().port);
const origin = "http://127.0.0.1:" + port;
await new Promise(resolve => probe.close(resolve));
const root = mkdtempSync(join(tmpdir(), "tvpb-moc5-"));
console.log("Bản sao thử video", root);
const options = { cwd: root, stdio: "inherit", env: { ...process.env, SITE_URL: origin } };
for (const path of ["app", "components", "lib", "scripts", "content", "public", "package.json", "package-lock.json",
  "tsconfig.json", "mdx-components.tsx", "next.config.mjs", "postcss.config.mjs"]) {
  cpSync(path, join(root, path), { recursive: true });
}

const speech = join(root, "content/bai-phat-bieu/dai-dien-nha-trai.mdx");
writeFileSync(speech, readFileSync(speech, "utf8").replace("featured: true", "featured: true\nvideoSlug: thu-loi-chao"));
const linked = join(root, "content/video/thu-loi-chao.mdx");
writeFileSync(linked, `---
title: Lời chào hai họ (video thử)
slug: thu-loi-chao
status: published
occasion: dam-cuoi
publishedAt: "2026-12-16"
youtubeId: TVPBtest501
durationSeconds: 125
description: Dữ liệu thử liên kết với bài Đại diện nhà trai. ID giả lập, không có clip thật.
poster:
  src: /images/dai-dien-nha-trai-ai.webp
  alt: Bố chú rể cầm micro dưới rạp cưới.
---
`);
writeFileSync(join(root, "content/video/thu-khai-mac.mdx"), `---
title: Khai mạc cuộc họp (video thử)
slug: thu-khai-mac
status: published
occasion: cuoc-hop
publishedAt: "2026-12-16"
youtubeId: TVPBtest502
durationSeconds: 58
description: Video độc lập dùng ảnh mặc định của dịp. ID giả lập, không có clip thật.
---
`);
execFileSync(process.execPath, [process.env.npm_execpath, "ci", "--prefer-offline", "--no-fund", "--no-audit"], options);
const generate = () => execFileSync(process.execPath, ["scripts/content.mjs", "generate"], options);
if (testing) generate();
const command = testing ? ["node_modules/next/dist/bin/next", "dev", "--hostname", "127.0.0.1"] : ["scripts/dev.mjs"];
const server = spawn(process.execPath, [...command, "--port", port], options);
const exit = once(server, "close");
for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => server.kill(signal));
try {
  for (let i = 0; i < 90; i++) {
    if (server.exitCode !== null) throw new Error("Máy chủ thử đã dừng");
    if ((await fetch(origin + "/video").catch(() => null))?.ok) break;
    if (i === 89) throw new Error("Chưa mở được thư viện thử");
    await wait(500);
  }
  console.log("Dữ liệu thử", origin + "/video", origin + "/bai-phat-bieu/dai-dien-nha-trai#video");
  if (testing) {
    const { checkVideo } = await import("./video.mjs");
    await checkVideo({ origin, linked, generate, production: process.env.VIDEO_PRODUCTION ?? "http://127.0.0.1:3500" });
  } else await exit;
} finally {
  if (server.exitCode === null && !server.signalCode) server.kill();
  await exit;
  if (testing && dirname(resolve(root)) === resolve(tmpdir()) && root.startsWith(join(tmpdir(), "tvpb-moc5-"))) {
    // Next dev còn tiến trình con. Chờ Windows nhả khóa trước khi dọn bản sao.
    if (process.platform === "win32") await wait(2000);
    await rm(root, { recursive: true, force: true, maxRetries: 8, retryDelay: 300 });
  }
}
