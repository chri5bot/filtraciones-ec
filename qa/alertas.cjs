const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const ctx = await browser.newContext({
      baseURL: process.env.URL || "http://127.0.0.1:3000",
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(5000);
    const changes = [];
    await page.route("**/api/avisos", (route) => {
      const req = route.request();
      if (req.method() === "POST") changes.push(req.postDataJSON().baja);
      return route.fulfill({ json: { publicKey: "test", ok: true } });
    });
    await page.addInitScript(() => {
      Object.defineProperty(Notification, "permission", {
        value: location.search.includes("blocked") ? "denied" : "default",
      });
      const pushManager = {
        getSubscription: async () => null,
        subscribe: async () => ({
          toJSON: () => ({}),
          unsubscribe: async () => true,
        }),
      };
      Object.defineProperty(navigator, "serviceWorker", {
        value: {
          register: async () => {},
          ready: Promise.resolve({ pushManager }),
        },
      });
    });
    await page.goto("/alertas");
    await page
      .getByText("Notificaciones desactivadas en este navegador.")
      .waitFor();
    const button = page.locator("#subscribe");
    await button.click();
    await page
      .getByText("Notificaciones activadas.", { exact: true })
      .waitFor();
    await button.click();
    await page.getByText("Suscripción cancelada.").waitFor();
    assert.deepEqual(changes, [false, true]);
    await page.locator(".copiar button").click();
    await page.getByText("Copiado", { exact: true }).waitFor();
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      await page.locator(".copiar code").textContent(),
    );
    for (const colorScheme of ["dark", "light"]) {
      await page.emulateMedia({ colorScheme });
      for (const width of [320, 375, 768, 1370]) {
        await page.setViewportSize({ width, height: 850 });
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        );
      }
      const issues = (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "best-practice"])
          .analyze()
      ).violations;
      assert.deepEqual(
        issues.map((v) => [v.id, v.nodes[0].failureSummary]),
        [],
      );
    }
    await page.goto("/alertas?blocked");
    await page.getByText(/Notificaciones bloqueadas/).waitFor();
    assert(await button.isHidden());
    console.log("Alertas OK");
  } finally {
    await browser.close();
  }
})();
