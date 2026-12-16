import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { cpSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const port = process.argv[2] ?? "3300";
if (!/^\d{1,5}$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
  throw new Error("Cổng xem trước phải nằm trong khoảng 1 đến 65535.");
}
const origin = "http://127.0.0.1:" + port;
const root = mkdtempSync(join(tmpdir(), "tvpb-moc4-"));
const options = { cwd: root, stdio: "inherit", env: { ...process.env, SITE_URL: origin } };
for (const path of ["app", "components", "lib", "scripts", "content", "public", "package.json", "package-lock.json",
  "tsconfig.json", "mdx-components.tsx", "next.config.mjs", "postcss.config.mjs"]) {
  cpSync(path, join(root, path), { recursive: true });
}

console.log("Bản sao xem trước Mốc 4:", root);
const npm = process.env.npm_execpath;
for (const args of [["ci", "--prefer-offline", "--no-fund", "--no-audit"], ["run", "content:check"], ["run", "build"]]) {
  execFileSync(process.execPath, [npm, ...args], options);
}
console.log("Xem danh mục Mốc 4:", origin + "/bai-phat-bieu");
const server = spawn(process.execPath, [
  "node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", port,
], options);
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => server.kill());
}
const [code] = await once(server, "exit");
process.exitCode = code ?? 0;
