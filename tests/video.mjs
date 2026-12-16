import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { chromium } from "playwright";

const speech = "/bai-phat-bieu/dai-dien-nha-trai";
const poster = "/images/dai-dien-nha-trai-ai.webp";
const youtube = "https://www.youtube.com";
const api = youtube + "/iframe_api";
const id = "TVPBtest501";
const filters = ["", "cuoc-hop", "buoi-tiec", "dam-cuoi"];

// Chỉ thay phản hồi bên ngoài. Trang tự tạo iframe, URL và sự kiện tải.
const mockAPI = `
  window.YT = {
    Player: class {
      constructor(frame, { events }) {
        this.frame = frame;
        window.eventsForTest = events;
        frame.addEventListener('load', () => events.onReady());
      }
      destroy() { this.frame.remove(); }
    }
  };
  window.onYouTubeIframeAPIReady();
`;

async function checkPoster(card, expected) {
  const img = card.locator("img");
  await img.scrollIntoViewIfNeeded();
  const src = new URL(await img.evaluate(async node => {
    await node.decode();
    return node.currentSrc;
  }));
  assert.equal(src.origin, new URL(card.page().url()).origin);
  assert.equal(src.searchParams.get("url") ?? src.pathname, expected);
}

async function checkEmpty(page, production) {
  await page.goto(production + "/video");
  const links = page.locator(".filters a");
  assert.equal(await links.count(), 4);
  for (const [index, slug] of filters.entries()) {
    const url = production + "/video" + (slug ? "?occasion=" + slug : "");
    await links.nth(index).click();
    await page.waitForURL(url);
    await page.locator(".empty h2").filter({ hasText: "Chưa có video minh họa" }).waitFor();
    assert.equal(await links.nth(index).getAttribute("aria-current"), "page");
    assert.equal(await page.locator("main button, iframe, .video-player").count(), 0);
    const target = slug ? "/dip/" + slug : "/bai-phat-bieu";
    assert.equal(await page.locator(".empty a").getAttribute("href"), target);
    await page.locator(".empty a").click();
    await page.waitForURL(production + target);
    await page.locator(".sample-card").first().waitFor();
    await page.goto(production + "/video");
  }
  await page.goto(production + speech);
  assert.equal(await page.locator('#video, a[href="#video"]').count(), 0);
  console.log("V01 đạt", production, filters);
}

async function checkFailure(card, title) {
  await card.getByRole("alert").waitFor();
  assert.equal(await card.locator("h2").innerText(), title);
  await checkPoster(card, poster);
  await card.getByRole("button", { name: "Thử lại" }).waitFor();
  assert.equal(await card.getByText("Mở trên YouTube").getAttribute("href"), youtube + "/watch?v=" + id);
  assert.equal(await card.locator("iframe").count(), 0);
}

async function checkCopy(page) {
  const text = await page.locator("#speech-text").innerText();
  assert.ok(text.length > 200);
  await page.getByText("Sao chép lời mẫu", { exact: true }).click();
  await page.getByText("Đã sao chép lời phát biểu.").waitFor();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert.equal(copied.replaceAll("\r\n", "\n"), text);
}

async function checkWithdrawal(page, origin, linked, generate) {
  const source = readFileSync(linked, "utf8");
  async function verify(visible) {
    generate?.();
    for (const [path, selector] of [["/video", "#thu-loi-chao"], [speech, "#video"]]) {
      for (let i = 0; i < 40; i++) {
        const response = await page.goto(origin + path);
        assert.equal(response.status(), 200);
        if (await page.locator(selector).count() === Number(visible)) break;
        await wait(300);
      }
      assert.equal(await page.locator(selector).count(), Number(visible));
      if (path === speech) {
        assert.equal(await page.locator('a[href="#video"]').count(), Number(visible));
        await page.locator("#speech-text").waitFor();
      } else await page.locator("#thu-khai-mac").waitFor();
    }
  }
  try {
    writeFileSync(linked, source.replace("status: published", "status: draft"));
    await verify(false);
  } finally {
    writeFileSync(linked, source);
    await verify(true);
  }
}

export async function checkVideo({ origin, production, linked, generate }) {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    console.log("Chrome", browser.version());
    const page = await browser.newPage({ viewport: { width: 390, height: 844 },
      permissions: ["clipboard-read", "clipboard-write"] });
    page.setDefaultTimeout(25000);
    const errors = [];
    const requests = [];
    let blockAPI = false;
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", req => {
      if (![origin, production].includes(new URL(req.url()).origin)) requests.push(req.url());
    });
    await page.route("**/*", route => {
      const url = route.request().url();
      if ([origin, production].includes(new URL(url).origin)) return route.continue();
      if (url === api && !blockAPI) return route.fulfill({ contentType: "application/javascript", body: mockAPI });
      if (url.startsWith(youtube + "/embed/")) return route.fulfill({ contentType: "text/html; charset=utf-8", body: "<p>Video thử</p>" });
      return route.abort("internetdisconnected");
    });
    await checkEmpty(page, production);
    assert.deepEqual(requests, []);
    for (const [i, count] of [2, 1, 0, 1].entries()) {
      await page.goto(origin + "/video" + (i ? "?occasion=" + filters[i] : ""));
      assert.equal(await page.locator(".video-player").count(), count);
      if (i === 1) {
        await checkPoster(page.locator("#thu-khai-mac"), "/images/dip-cuoc-hop-ai.webp");
        assert.equal(await page.locator("time").innerText(), "0:58");
      }
      if (i === 2) assert.equal(await page.locator(".empty a").getAttribute("href"), "/dip/buoi-tiec");
    }
    assert.deepEqual(requests, []);
    for (const path of ["/video", speech]) {
      requests.length = 0;
      await page.goto(origin + path);
      const card = page.locator(path === speech ? "#video" : "#thu-loi-chao");
      if (path === speech) {
        await page.getByText("Xem video", { exact: true }).click();
        await page.waitForURL(origin + speech + "#video");
      }
      await checkPoster(card, poster);
      const title = await card.locator("h2").innerText();
      assert.equal(await card.locator("time").innerText(), "2:05");
      await page.waitForLoadState("networkidle");
      assert.equal(await page.locator("iframe").count(), 0);
      assert.deepEqual(requests, []);
      console.log("V02", path, "trước Phát", requests, "0 iframe", poster);
      await card.getByRole("button", { name: /^Phát / }).click();
      await card.locator("iframe").waitFor();
      await card.frameLocator("iframe").getByText("Video thử").waitFor();
      const embed = await card.locator("iframe").getAttribute("src");
      assert.equal(new URL(embed).pathname, "/embed/" + id);
      assert.equal(new URL(embed).searchParams.get("origin"), origin);
      assert.deepEqual(requests, [api, embed]);
      console.log("V02", path, "sau Phát", requests, "1 iframe");
      await page.evaluate(() => window.eventsForTest.onError({ data: 101 }));
      await checkFailure(card, title);
      if (path === speech) await checkCopy(page);
      await card.getByText("Thử lại").click();
      await card.locator("iframe").waitFor();
      await card.frameLocator("iframe").getByText("Video thử").waitFor();
      assert.deepEqual(requests, [api, embed, embed]);
      await page.context().setOffline(true);
      await checkFailure(card, title);
      if (path === speech) await checkCopy(page);
      await page.context().setOffline(false);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }

    blockAPI = true;
    await page.setViewportSize({ width: 1440, height: 960 });
    await page.goto(origin + speech);
    const card = page.locator("#video");
    const title = await card.locator("h2").innerText();
    await card.getByRole("button", { name: /^Phát / }).click();
    await checkFailure(card, title);
    await checkCopy(page);
    blockAPI = false;
    await card.getByText("Thử lại").click();
    await card.locator("iframe").waitFor();
    await card.frameLocator("iframe").getByText("Video thử").waitFor();
    await card.getByRole("status").waitFor({ state: "hidden" });
    await page.evaluate(() => window.eventsForTest.onStateChange({ data: 3 }));
    await checkFailure(card, title);
    await card.getByText("Video mất quá lâu để tải.").waitFor();
    await checkCopy(page);
    await checkWithdrawal(page, origin, linked, generate);
    assert.deepEqual(errors, []);
    console.log("V03 đạt · cấm nhúng, mất mạng, chặn API, quá hạn, thử lại, sao chép, rút và khôi phục");
  } finally {
    await browser.close();
  }
}
