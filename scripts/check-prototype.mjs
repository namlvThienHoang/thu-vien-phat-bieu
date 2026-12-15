import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3100";
const output = path.resolve("docs", "moc-1");
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
const external = new Set();

async function inspect(page, width, name, capture) {
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, name);
  if (capture) {
    await page.screenshot({ path: path.join(output, `${width}-${name}.png`), fullPage: true });
  }
}

try {
  await mkdir(output, { recursive: true });
  console.log("Chrome", browser.version());
  for (const [width, height] of [[390, 844], [1440, 900], [320, 760], [768, 1024]]) {
    const capture = width === 390 || width === 1440;
    const context = await browser.newContext({ viewport: { width, height }, permissions: ["clipboard-read", "clipboard-write"] });
    const page = await context.newPage();
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", msg => { if (msg.type() === "error") errors.push(msg.location().url + " " + msg.text()); });
    page.on("request", request => { if (new URL(request.url()).origin !== origin) external.add(request.url()); });
    await page.goto(origin);
    await inspect(page, width, "trang-chu", capture);
    await page.getByRole("link", { name: "Chọn dịp phát biểu" }).click();
    assert.equal(new URL(page.url()).hash, "#chon-dip");
    for (const slug of ["cuoc-hop", "buoi-tiec"]) {
      await page.locator(`a[href="/dip/${slug}"]`).click();
      await page.getByRole("heading", { name: "Chưa có bài mẫu cho dịp này" }).waitFor();
      await page.goBack();
      await page.waitForURL(origin + "/#chon-dip");
    }
    await page.locator('a[href="/dip/dam-cuoi"]').click();
    await page.getByRole("heading", { name: "Đám cưới", exact: true }).waitFor();
    await inspect(page, width, "dam-cuoi", capture);
    await page.locator('a[href="/bai-phat-bieu/dai-dien-nha-trai"]').click();
    await page.getByRole("heading", { name: "Phát biểu đại diện nhà trai" }).waitFor();
    await inspect(page, width, "bai-mau", capture);
    await page.getByRole("link", { name: "Lời phát biểu mẫu", exact: true }).click();
    const speech = await page.locator(".speech").innerText();
    assert.ok(speech.includes("\n\n"));
    await page.getByRole("button", { name: "Sao chép lời mẫu" }).click();
    await page.getByText("Đã sao chép lời phát biểu.").waitFor();
    // Windows trả CRLF khi đọc clipboard. Giữ nguyên số dòng và mọi ký tự còn lại.
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(copied.replaceAll("\r\n", "\n"), speech);
    await context.grantPermissions([], { origin });
    await page.getByRole("button", { name: "Sao chép lời mẫu" }).click();
    await page.getByRole("status").filter({ hasText: "Hãy chọn phần lời mẫu" }).waitFor();
    await page.getByRole("navigation", { name: "Đường dẫn" }).getByRole("link", { name: "Đám cưới" }).click();
    await page.getByRole("navigation", { name: "Điều hướng chính" }).getByRole("link", { name: "Video" }).click();
    await page.getByRole("heading", { name: "Chưa có video minh họa" }).waitFor();
    await inspect(page, width, "video", capture);
    for (const [label, slug] of [["Cuộc họp", "cuoc-hop"], ["Buổi tiệc", "buoi-tiec"], ["Đám cưới", "dam-cuoi"], ["Tất cả", ""]]) {
      await page.getByRole("navigation", { name: "Chọn dịp cho video" }).getByRole("link", {name:label}).click();
      await page.waitForURL(origin + "/video" + (slug ? "?occasion=" + slug : ""));
      await page.getByRole("heading", {name:"Chưa có video minh họa"}).waitFor();
      assert.equal(await page.locator(".empty a").getAttribute("href"), slug ? "/dip/" + slug : "/bai-phat-bieu");
      assert.equal(await page.locator("iframe, video").count(), 0);
    }
    await page.locator(".empty a").click();
    await page.getByRole("heading", {name:"Bài phát biểu mẫu", exact:true}).waitFor();
    console.log(`${width} × ${height} · đạt luồng chọn dịp, đọc, clipboard, Video và kiểm tràn ngang`);
    await context.close();
  }
  assert.deepEqual(errors, []);
  assert.deepEqual([...external], []);
} finally {
  await browser.close();
}
