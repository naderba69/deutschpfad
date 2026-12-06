import { chromium } from "@playwright/test";
const tag = process.argv[2];
const browser = await chromium.launch({ executablePath: "/tmp/chromium", args: ["--no-sandbox"] });
const views = [
  { name: "desktop", viewport: { width: 1280, height: 800 } },
  { name: "mobile", viewport: { width: 390, height: 844 }, isMobile: true },
];
for (const v of views) {
  const ctx = await browser.newContext({ viewport: v.viewport, isMobile: !!v.isMobile, locale: "ar-TN" });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:3000/lesson/a1-01b", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `.pons-scratch/shots/${tag}-${v.name}-top.png` });
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `.pons-scratch/shots/${tag}-${v.name}-scrolled.png` });
  const sticky = await page.evaluate(() =>
    [...document.querySelectorAll("*")].filter((el) => {
      const cs = getComputedStyle(el);
      return (cs.position === "sticky") && el.getBoundingClientRect().height > 0;
    }).map((el) => ({ tag: el.tagName, h: Math.round(el.getBoundingClientRect().height), top: getComputedStyle(el).top, bottom: getComputedStyle(el).bottom, text: (el.textContent || "").trim().slice(0, 50) })),
  );
  console.log(v.name, JSON.stringify(sticky));
  await ctx.close();
}
await browser.close();
