const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const sizes = [403, 390, 375, 360, 320];
  const results = [];

  for (const w of sizes) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto('http://127.0.0.1:8080', { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);

    const info = await page.evaluate(() => {
      const html = document.documentElement;
      const body = document.body;
      const overflow = html.scrollWidth - html.clientWidth;
      const offenders = [];
      const all = Array.from(document.querySelectorAll('body *'));
      for (const el of all) {
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        if (r.right > window.innerWidth + 1 || r.left < -1) {
          offenders.push({
            tag: el.tagName.toLowerCase(),
            cls: el.className || '',
            right: Math.round(r.right),
            left: Math.round(r.left),
            width: Math.round(r.width)
          });
          if (offenders.length >= 8) break;
        }
      }
      return {
        scrollWidth: html.scrollWidth,
        clientWidth: html.clientWidth,
        overflow,
        offenders
      };
    });

    const shot = `qa/adaptive-${w}.png`;
    await page.screenshot({ path: shot, fullPage: true });
    results.push({ width: w, ...info, screenshot: shot });
  }

  fs.writeFileSync('qa/adaptive-403-report.json', JSON.stringify(results, null, 2));
  await browser.close();
})();
