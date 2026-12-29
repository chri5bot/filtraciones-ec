const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  { AxeBuilder } = require("@axe-core/playwright");
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  try {
    const ctx = await b.newContext({
      baseURL: process.env.URL || "http://127.0.0.1:4321",
      colorScheme: "dark",
      reducedMotion: "reduce",
    });
    const p = await ctx.newPage();
    p.setDefaultTimeout(4000);
    let errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const casos = require("../data.json")
      .slice(0, 6)
      .map((ficha, i) => ({ ficha, version: 1, visible: i !== 1 }));
    const responses = {
      leer: {
        casos,
        aportes: [
          {
            id: 1,
            origen: "Web",
            url: "https://example.org/noticia",
            creado: "2026-12-28",
          },
        ],
      },
      presencia: { total: 12 },
      vistas: {
        corte: "12:30",
        horas: Array.from({ length: 24 }, (_, i) => ({
          etiqueta: i + ":00",
          total: i,
        })),
        dias: [{ etiqueta: "28/12", total: 30 }],
        totales: { cinco: 3, treinta: 8, hoy: 30, mes: 270 },
      },
    };
    await p.route("**/api/editor", (r) =>
      r.fulfill({ json: responses[r.request().postDataJSON().accion] }),
    );
    const btn = (name) => p.getByRole("button", { name, exact: true });
    async function check(label) {
      for (let width of [1440, 320, 390]) {
        await p.setViewportSize({ width, height: 900 });
        await p.emulateMedia({ colorScheme: width === 390 ? "light" : "dark" });
        await p.evaluate(() => document.fonts.ready);
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          label + " " + width,
        );
        if (process.env.SHOTS)
          await p.screenshot({
            path: process.env.SHOTS + "/" + label + width + ".png",
          });
      }
      const issues = (
        await new AxeBuilder({ page: p })
          .include(".workspace")
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "best-practice"])
          .analyze()
      ).violations;
      assert.deepEqual(
        issues.map((i) => [i.id, i.nodes[0].target]),
        [],
      );
    }
    await p.goto("/editor");
    await p.waitForSelector("astro-island:not([ssr]) .editorLogin");
    await check("login");
    await p.getByLabel("Clave de edición").fill("test");
    await btn("Mostrar clave").click();
    await btn("Ocultar clave").click();
    await btn("Entrar").click();
    await p.locator(".deskRow").first().waitFor();
    await check("desk");
    await btn("Borradores 1").click();
    assert.equal(await p.locator(".deskRow").count(), 1);
    await p.getByLabel("Buscar fichas").fill("xyz-sin-resultados");
    await btn("Limpiar filtros").click();
    assert.equal(await p.locator(".deskRow").count(), 6);
    await p.locator(".deskRow button").first().click();
    await check("sheet");
    await p.getByLabel("Título descriptivo").fill("Cambio local");
    p.once("dialog", (d) => d.accept());
    await btn("Cancelar").click();
    await btn("Fuentes 1").click();
    await btn("Preparar ficha").click();
    await btn("Cancelar").click();
    await btn("Monitor").click();
    await btn("Buscar noticias").waitFor();
    await btn("Estadísticas").click();
    await p.getByText("Últimos 5 min").waitFor();
    await check("stats");
    await btn("Nuevo caso").click();
    await btn("Guardar borrador").waitFor();
    await btn("Cancelar").click();
    await btn("Salir").click();
    await btn("Entrar").waitFor();
    assert.deepEqual(errors, []);
    console.log("Editor OK");
  } finally {
    await b.close();
  }
})();
