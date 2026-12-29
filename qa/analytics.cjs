// Run on a local build served with GA_MEASUREMENT_ID=G-TEST123456. Intercept Google before any request.
const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  try {
    const p = await b.newPage({
      baseURL: "http://127.0.0.1:3417",
      viewport: { width: 320, height: 680 },
    });
    p.setDefaultTimeout(4000);
    let tags = 0;
    await p.route("https://www.googletagmanager.com/**", (r) => {
      tags++;
      return r.fulfill({ contentType: "application/javascript", body: " " });
    });
    await p.goto("/?q=private#private");
    assert.equal(tags, 0);
    await p.getByText("Rechazar", { exact: true }).click();
    await p.goto("/privacidad");
    assert.equal(tags, 0);
    await p.locator("#analytics-settings").click();
    await p.getByText("Aceptar", { exact: true }).click();
    await p.waitForLoadState("networkidle");
    assert.equal(tags, 1);
    await p.goto("/?q=private#private");
    await p.getByRole("searchbox").fill("private");
    await p.waitForFunction(() =>
      window.dataLayer?.some((x) => x[1] === "registry_search"),
    );
    assert.equal(tags, 2);
    assert.ok(
      !JSON.stringify(await p.evaluate(() => window.dataLayer)).includes(
        "private",
      ),
    );
    await p.goto("/editor");
    assert.equal(tags, 2);
    await p.goto("/privacidad");
    await p.locator("#analytics-settings").click();
    await p.getByText("Rechazar", { exact: true }).click();
    await p.waitForLoadState("networkidle");
    await p.goto("/");
    assert.equal(tags, 3);
    console.log(
      "Consent, page view, search, editor exclusion and revocation OK",
    );
  } finally {
    await b.close();
  }
})();
