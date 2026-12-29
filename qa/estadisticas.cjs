const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { AxeBuilder } = require("@axe-core/playwright");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const context = await browser.newContext({
      baseURL: process.env.URL || "http://127.0.0.1:3000",
    });
    const page = await context.newPage();
    await page.goto("/estadisticas");
    await page.waitForSelector(".insights astro-island:not([ssr])");
    const links = page.locator(".caseBreakdown a");
    const total = await links.count();
    const docs = Number(await page.locator(".stateRow b").first().innerText());
    for (const [width, colorScheme] of [
      [320, "dark"],
      [390, "light"],
      [1440, "light"],
    ]) {
      await page.setViewportSize({ width, height: 850 });
      await page.emulateMedia({ colorScheme });
      await page.reload();
      await page.waitForSelector(".insights astro-island:not([ssr])");
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      const result = await new AxeBuilder({ page })
        .include(".insights")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "best-practice"])
        .analyze();
      assert.deepEqual(
        result.violations.map((v) => v.id),
        [],
      );
    }
    await page.locator(".stateRow").first().click();
    assert.equal(await links.count(), docs);
    assert.equal(
      await page.getByText("Datos expuestos", { exact: true }).count(),
      1,
    );
    await page.getByText("Restablecer", { exact: true }).click();
    const year = page.locator("button.periodColumn").last();
    const count = Number(await year.locator("b").innerText());
    await year.click();
    assert.equal(await links.count(), count);
    await page.getByRole("button", { name: "Tabla", exact: true }).click();
    const months = await page
      .locator(".tableScroll tbody td:last-child")
      .allTextContents();
    assert.equal(months.length, 12);
    assert.equal(
      months.reduce((sum, x) => sum + Number(x), 0),
      count,
    );
    await page.getByText("Restablecer", { exact: true }).click();
    assert.equal(await links.count(), total);
  } finally {
    await browser.close();
  }
})();
