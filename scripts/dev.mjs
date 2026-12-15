import { spawn } from "node:child_process";
import { watch } from "chokidar";
import { run } from "./content.mjs";

const watcher = watch(["content", "public/images"], { ignoreInitial: true });
let pending;
function update() {
  try {
    run("dev");
  } catch (error) {
    console.error("Chưa cập nhật được chỉ mục", error);
  }
}
watcher.on("all", () => {
  clearTimeout(pending);
  pending = setTimeout(update, 150);
});
await new Promise(resolve => watcher.once("ready", resolve));
run("dev");
const server = spawn(process.execPath, [
  "node_modules/next/dist/bin/next", "dev", "--hostname", "127.0.0.1", ...process.argv.slice(2),
], { stdio: "inherit" });
server.on("exit", async code => {
  await watcher.close();
  process.exitCode = code ?? 0;
});
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => server.kill(signal));
}
