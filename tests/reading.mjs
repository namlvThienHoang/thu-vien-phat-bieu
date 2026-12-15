import assert from "node:assert/strict";
import { chromium } from "playwright";
import { exampleText, filteredPath, speechPath } from "./fixtures.mjs";

const wedding = "/dip/dam-cuoi";
const nextPath = filteredPath + "&page=2";
const guide = "/huong-dan/thu-le-cuoi";

async function checkFilters(page, origin) {
  const cards = page.locator(".speech-grid .sample-card");
  const role = page.locator('select[name="role"]');
  const duration = page.locator('select[name="duration"]');
  const submit = page.getByRole("button", { name: "Áp dụng" });
  await page.goto(wedding);
  assert.deepEqual(await role.locator("option").allTextContents(), ["Tất cả", "Đại diện nhà gái", "Đại diện nhà trai"]);
  await role.selectOption("dai-dien-nha-gai");
  await duration.selectOption("medium");
  await submit.click();
  await page.waitForURL(origin + filteredPath);
  const first = await cards.evaluateAll(items => items.map(item => item.pathname));
  assert.equal(first.length, 12);
  for (const text of await cards.allTextContents()) {
    assert.match(text, /Đại diện nhà gái/);
    assert.match(text, /[345] phút/);
  }
  await page.getByRole("link", { name: "Trang sau" }).click();
  await page.waitForURL(origin + nextPath);
  await page.locator('a[rel="prev"]').waitFor();
  assert.equal(await cards.count(), 1);
  const last = await cards.getAttribute("href");
  const expected = Array.from({ length: 13 }, (_, i) => "/bai-phat-bieu/thu-nha-gai-" + String(i + 1).padStart(2, "0"));
  assert.deepEqual([...first, last], expected);
  console.log("F01–F03 ·", first.length, "+ 1", first[0], first.at(-1), last);
  await page.reload();
  assert.equal(await cards.count(), 1);
  assert.equal(await role.inputValue(), "dai-dien-nha-gai");
  assert.equal(await duration.inputValue(), "medium");
  const tab = await page.context().newPage();
  await tab.goto(page.url());
  assert.equal(await tab.locator(".speech-grid a").getAttribute("href"), last);
  await tab.close();
  await page.goBack();
  await page.waitForURL(origin + filteredPath);
  await page.locator('a[rel="next"]').waitFor();
  assert.equal(await cards.count(), 12);
  await page.goto(nextPath);
  await duration.selectOption("short");
  await submit.click();
  await page.waitForURL(origin + wedding + "?role=dai-dien-nha-gai&duration=short");
  await page.getByText("Không tìm thấy bài mẫu phù hợp").waitFor();
  assert.equal(await page.locator('a[href="' + guide + '"]').count(), 1);
  await page.getByRole("link", { name: "Xóa bộ lọc" }).click();
  await page.waitForURL(origin + wedding);
  await page.locator('a[rel="next"]').waitFor();
  assert.equal(await role.inputValue(), "");
  assert.equal(await duration.inputValue(), "");
  await page.goto("/dip/buoi-tiec");
  await page.getByText("Chưa có bài mẫu cho dịp này").waitFor();
  assert.equal(await page.getByRole("link", {name: "Cách nâng ly"}).count(), 1);
  for (const [input, output] of [
    [filteredPath + "&page=999", nextPath],
    [filteredPath + "&page=0", filteredPath],
    [filteredPath + "&page=1&page=2", filteredPath],
    [filteredPath + "&role=dai-dien-nha-trai&x=1", wedding + "?duration=medium"],
    [wedding + "?role=nguoi-chu-tri&duration=short&duration=long", wedding],
    [wedding + "?duration=medium&role=dai-dien-nha-gai", filteredPath],
    ["/bai-phat-bieu?duration=all&role=&page=abc", "/bai-phat-bieu"],
  ]) {
    const response = await page.goto(input);
    assert.equal(response.status(), 200);
    assert.equal(page.url(), origin + output);
    assert.equal(response.request().redirectedFrom()?.redirectedFrom() ?? null, null);
  }
  assert.equal(await page.locator(".guide-groups h3").count(), 2);
  await page.goto("/bai-phat-bieu?duration=long");
  assert.equal(await cards.count(), 1);
  assert.match(await cards.innerText(), /6 phút/);
  console.log("F04–F06 · tải lại, tab mới, Quay lại, đặt lại trang, chuẩn hoá URL, hướng dẫn và hai trạng thái rỗng");
}

async function checkReader(page, origin) {
  await page.goto("/");
  assert.equal(await page.locator(".featured a").getAttribute("href"), "/bai-phat-bieu/thu-nha-trai");
  await page.goto(speechPath);
  const toc = page.getByRole("navigation", { name: "Mục lục" });
  const links = toc.getByRole("link");
  assert.deepEqual(await links.allTextContents(), ["Lời dẫn", "Dàn ý", "Lời phát biểu mẫu", "Gợi ý cá nhân hóa"]);
  for (const link of await links.all()) {
    const hash = await link.getAttribute("href");
    await link.click();
    await page.waitForURL(origin + speechPath + hash);
    await page.waitForFunction(id => {
      const rect = document.querySelector(id).getBoundingClientRect();
      return rect.top >= -1 && rect.top < innerHeight;
    }, hash);
  }
  await page.locator(`a[href="${guide}"]`).click();
  await page.locator(".guide").waitFor();
  assert.equal(await page.locator(".guide a").count(), 1);
  await page.locator(".guide a").click();
  await page.waitForURL(origin + speechPath);
  const copy = page.getByRole("button", {name: "Sao chép lời mẫu"});
  const text = page.locator(".speech");
  assert.equal(await text.textContent(), exampleText);
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await copy.click();
  await page.getByText("Đã sao chép lời phát biểu.").waitFor();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert.equal(copied.replaceAll("\r\n", "\n"), exampleText);
  await page.context().grantPermissions([], { origin });
  await copy.click();
  await page.getByRole("status").filter({hasText: "Hãy chọn phần lời mẫu"}).waitFor();
  await text.selectText();
  assert.equal(await page.evaluate(() => getSelection().toString()), exampleText);
  console.log("R01–R03 · nổi bật, bốn neo, hướng dẫn, liên kết, clipboard cho phép/từ chối, chọn tay");
}

async function checkNavigation(page) {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of ["/", filteredPath, speechPath, "/video"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator("header nav [aria-current]").count(), 1);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, path + " " + width);
      if (path === filteredPath || path === "/") {
        const columns = await page.locator(".occasion-grid").evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length);
        assert.equal(columns, width <= 650 ? 1 : width <= 900 ? 2 : 3);
      }
      if (path === speechPath) {
        await page.evaluate(() => { document.documentElement.style.fontSize = "150%"; });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, "Tăng chữ " + width);
      }
    }
  }
  await page.goto(filteredPath);
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").innerText(), "Đến nội dung chính");
  await page.keyboard.press("Enter");
  await page.waitForURL(url => url.hash === "#main");
  for (const name of ["role", "duration"]) {
    for (let i = 0; i < 6 && !(await page.locator(`select[name="${name}"]:focus`).count()); i++) {
      await page.keyboard.press("Tab");
    }
    const focused = page.locator(`select[name="${name}"]:focus`);
    assert.equal(await focused.count(), 1);
    assert.equal(await focused.evaluate(el => getComputedStyle(el).outlineStyle), "solid");
    await page.keyboard.press("Alt+ArrowDown");
    await page.keyboard.press("Escape");
    assert.equal(await focused.count(), 1);
  }
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").innerText(), "Áp dụng");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/dip/dam-cuoi?role=dai-dien-nha-gai&duration=medium");
  for (const slug of ["cuoc-hop", "buoi-tiec", "dam-cuoi"]) {
    await page.goto("/");
    await page.getByRole("link", {name:"Chọn dịp phát biểu"}).click();
    await page.locator(`a[href="/dip/${slug}"]`).click();
    await page.waitForURL("**/dip/" + slug);
    await page.locator(".crumb").waitFor();
    if (slug !== "buoi-tiec") {
      await page.locator(".speech-grid a").first().click();
      await page.locator(".speech").waitFor();
      await page.goBack();
      await page.locator(".speech-grid").waitFor();
    }
    await page.locator(".crumb a").first().click();
    await page.locator("#chon-dip").waitFor();
  }
  console.log("U01–U03 · 320/390/768/1440 px, 150% chữ, Tab/Enter/Escape, ba dịp và quay lại");
}

async function checkMetadata(page, origin) {
  const urls = ["/", "/bai-phat-bieu", filteredPath, nextPath, speechPath, guide, "/video"];
  for (const path of urls) {
    await page.goto(path);
    const canonical = origin + path.split("?")[0];
    const href = await page.locator('link[rel="canonical"]').getAttribute("href");
    const ogUrl = await page.locator('meta[property="og:url"]').getAttribute("content");
    assert.equal(new URL(href).href, canonical);
    assert.equal(new URL(ogUrl).href, canonical);
    assert.ok(await page.locator('meta[name="description"]').getAttribute("content"));
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
  }
  const sitemap = await (await page.request.get("/sitemap.xml")).text();
  assert.equal(sitemap.match(/<loc>/g).length, 23);
  assert.ok(sitemap.includes(origin + speechPath));
  assert.ok(sitemap.includes(origin + guide));
  assert.doesNotMatch(sitemap, /thu-nhap|bien-tap|<loc>[^<]*\?/);
  for (const path of ["/bai-phat-bieu/thu-nhap", "/dip/la", "/huong-dan/la", "/bien-tap"]) {
    assert.equal((await page.request.get(path)).status(), 404, path);
  }
  console.log("Metadata, canonical, 23 URL sitemap và 404 đạt");
}

export async function checkReading(origin) {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    console.log("Chrome", browser.version());
    const context = await browser.newContext({ baseURL: origin });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await checkFilters(page, origin);
    await checkReader(page, origin);
    await checkNavigation(page);
    await checkMetadata(page, origin);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
