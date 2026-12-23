/**
 * Re-renders product photos from the 3D models.
 *
 *   npm i -D playwright sharp && npx playwright install chromium
 *   npm run dev            (in one terminal)
 *   npm run render         (in another; add slugs to limit it)
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const base = process.env.STUDIO_URL ?? "http://localhost:3000";
const only = process.argv.slice(2);

const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } });
page.on("pageerror", (error) => console.error(error.message));
await page.goto(`${base}/studio`);
await page.waitForFunction(() => Boolean(window.captureShot), null, { timeout: 120_000 });
const products = await page.evaluate(() => window.studioProducts);

for (const product of products) {
  if (only.length && !only.includes(product.slug)) continue;
  const folder = path.join("public/products", product.slug);
  await mkdir(folder, { recursive: true });
  for (const colorId of product.colors) {
    for (const view of [1, 2, 3, 4]) {
      const url = await page.evaluate(
        ([slug, id, v]) => window.captureShot(slug, id, v),
        [product.slug, colorId, view],
      );
      await sharp(Buffer.from(url.split(",")[1], "base64"))
        .resize(1000, 1000)
        .webp({ quality: 84, alphaQuality: 90 })
        .toFile(path.join(folder, `${colorId}-${view}.webp`));
    }
  }
  console.log("rendered", product.slug);
}
await browser.close();
