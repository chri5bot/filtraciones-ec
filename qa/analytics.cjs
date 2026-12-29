// Local SSR build with GA_MEASUREMENT_ID=G-TEST123456, VERCEL_ENV=production,
// a dummy DATABASE_URL and a test CRON_SECRET. No requests leave localhost.
const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  try {
    const p = await b.newPage({
      baseURL: "http://127.0.0.1:3417",
      viewport: { width: 320, height: 700 },
    });
    p.setDefaultTimeout(4500);
    let tags = 0;
    p.on("pageerror", (e) => console.log(e.message));
    const hits = [];
    await p.route("https://www.googletagmanager.com/**", (route) => {
      if (
        route
          .request()
          .url()
          .startsWith("https://www.googletagmanager.com/gtag/js")
      )
        tags++;
      return route.fulfill({
        contentType: "application/javascript",
        body: " ",
      });
    });
    await p.route("**/api/vista", (route) => {
      hits.push(route.request().postDataJSON());
      return route.fulfill({ status: 204 });
    });
    const layer = () =>
      p.evaluate(() => window.dataLayer.map((a) => Array.from(a)));
    await p.goto("/privacidad?q=private#private", {
      referer: "https://t.co/private",
    });
    await p.waitForLoadState("networkidle");
    assert.equal(tags, 1);
    assert.equal(hits.length, 1);
    assert.equal(hits[0].origen, "x");
    assert.equal(hits[0].pagina, "/privacidad");
    assert.deepEqual((await layer())[0].slice(0, 2), ["consent", "default"]);
    assert.equal((await layer())[0][2].analytics_storage, "denied");
    assert.ok(!JSON.stringify([hits, await layer()]).includes("private"));
    assert.equal(
      await p
        .locator("#analytics-choice,#analytics-settings,[data-allow]")
        .count(),
      0,
    );
    for (const choice of ["si", "no"]) {
      await p.evaluate((choice) => {
        localStorage.setItem("analitica-v1", choice);
        document.cookie = "_ga=legacy; Path=/";
        document.cookie =
          "_ga_TEST123456=legacy; Path=/; Domain=" + location.hostname;
      }, choice);
      assert.equal((await p.context().cookies()).length, 2);
      await p.reload();
      await p.waitForLoadState("networkidle");
      const events = await layer();
      assert.equal(events[0][2].analytics_storage, "denied");
      assert.equal(events.filter((a) => a[0] === "consent").length, 1);
      assert.equal(events.filter((a) => a[0] === "config").length, 1);
      assert.equal(
        await p.evaluate(() => localStorage.getItem("analitica-v1")),
        null,
      );
      assert.equal((await p.context().cookies()).length, 0);
    }
    await p.goto("/editor");
    assert.equal(tags, 3);
    assert.equal(hits.length, 3);
    assert.equal(
      (
        await p.request.post("/api/editor", { data: { accion: "vistas" } })
      ).status(),
      401,
    );
    await p.route("**/api/editor", (r) =>
      r.fulfill({
        json:
          r.request().postDataJSON().accion === "leer"
            ? { casos: [], aportes: [], monitor: null }
            : {
                corte: "12:00",
                totales: { cinco: 4, treinta: 12, hoy: 50, mes: 180 },
                casos: [{ etiqueta: "/casos/ejemplo", total: 7 }],
                origenes: [{ etiqueta: "directo", total: 23 }],
                horas: [{ etiqueta: "01/01 12:00", total: 12 }],
                dias: [],
              },
      }),
    );
    await p.getByLabel("Clave de edición").fill("test");
    await p.getByText("Entrar", { exact: true }).click();
    await p.getByText("Ver estadísticas privadas").click();
    await p.getByText("Directo o desconocido").waitFor();
    await p.getByText("Ver evolución por hora y día").click();
    await p.getByText("01/01 12:00").waitFor();
    assert.equal(
      await p.locator("#vistas").evaluate((el) => el.scrollWidth <= innerWidth),
      true,
    );
    console.log("Consent, anonymous counts, privacy and dashboard OK");
  } finally {
    await b.close();
  }
})();
