import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { filteredPath, speechPath, writeFixtures } from "./fixtures.mjs";

const testing = process.argv.includes("--test");
const listener = createServer().listen(testing ? 0 : 3200, "127.0.0.1");
await once(listener, "listening");
const port = String(listener.address().port);
await new Promise(resolve => listener.close(resolve));
const origin = "http://127.0.0.1:" + port;
const root = mkdtempSync(join(tmpdir(), "tvpb-moc3-"));
const options = { cwd: root, stdio: "inherit", env: { ...process.env, SITE_URL: origin } };
let server;
try {
  for (const file of ["app", "components", "lib", "scripts", "content/site", "package.json", "package-lock.json",
    "tsconfig.json", "mdx-components.tsx", "next.config.mjs", "postcss.config.mjs"]) {
    cpSync(file, join(root, file), { recursive: true });
  }
  writeFixtures(root);
  const npm = process.env.npm_execpath;
  execFileSync(process.execPath, [npm, "ci", "--prefer-offline", "--no-fund", "--no-audit"], options);
  execFileSync(process.execPath, [npm, "run", "build"], options);
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", port], options);
  const exit = once(server, "exit");
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw new Error("Máy chủ xem trước dừng khi khởi động");
    if (await fetch(origin).then(r => r.ok).catch(() => false)) break;
    if (i === 99) throw new Error("Quá hạn chờ máy chủ xem trước");
    await delay(250);
  }
  console.log("Dữ liệu thử Mốc 3", origin + filteredPath, origin + speechPath);
  if (testing) {
    const { checkReading } = await import("./reading.mjs");
    await checkReading(origin);
  } else {
    process.once("SIGINT", () => server.kill());
    process.once("SIGTERM", () => server.kill());
    await exit;
  }
} finally {
  if (server && server.exitCode === null && !server.signalCode) {
    const exit = once(server, "exit");
    server.kill();
    await exit;
  }
  if (dirname(resolve(root)) === resolve(tmpdir()) && root.startsWith(join(tmpdir(), "tvpb-moc3-"))) {
    rmSync(root, { recursive: true, force: true, maxRetries: 5 });
  }
}
