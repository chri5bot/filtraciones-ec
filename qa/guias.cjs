const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    for (const width of [375, 1366]) {
      const page = await browser.newPage({
        baseURL: process.env.URL || "http://127.0.0.1:3000",
        viewport: { width, height: 800 },
        colorScheme: width === 375 ? "dark" : "light",
        permissions: ["clipboard-read", "clipboard-write"],
      });
      const go = async (path) => {
        assert.equal((await page.goto(path)).status(), 200, path);
        await page.evaluate(() => document.fonts.ready);
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          path,
        );
      };
      await go("/guias");
      const guides = await page
        .locator(".guide-list a")
        .evaluateAll((links) =>
          links.map((a) => [
            a.pathname,
            Number(a.querySelector("small").textContent.match(/\d+/)?.[0] || 0),
          ]),
        );
      assert.ok(guides.length >= 7);
      await page.locator("#copiar-modelo").click({ timeout: 4000 });
      await page.getByText("Mensaje copiado").waitFor({ timeout: 3000 });
      assert.equal(
        await page.evaluate(() => navigator.clipboard.readText()),
        await page.locator("#modelo").textContent(),
      );
      for (const [path, count] of guides) {
        await go(path);
        assert.ok((await page.locator(".guide-steps li").count()) >= 3);
        const cases = page.locator('.guide-list a[href^="/casos/"]');
        assert.equal(await cases.count(), count, path);
        if (count) {
          await go(await cases.first().getAttribute("href"));
          assert.equal(
            await page.locator('#acciones a[href="' + path + '"]').count(),
            1,
          );
        }
      }
      await page.close();
      console.log(width, guides);
    }
  } finally {
    await browser.close();
  }
})();
