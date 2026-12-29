import test from "node:test";
import assert from "node:assert/strict";
import { anuario } from "../lib/anuario.mjs";
import { guides } from "../lib/guias.mjs";
import rows from "../data.json" with { type: "json" };

test("El informe anual cuenta cada ficha una vez por dimensión y enlaza guías existentes", () => {
  const a = anuario(rows);
  assert.equal(a.total, rows.filter((c) => c.fecha.startsWith("2026-")).length);
  assert.equal(a.meses.flat().length, a.total);
  for (const grupos of [a.niveles, a.sectores, a.estados]) {
    assert.equal(
      grupos.reduce((n, g) => n + g.cantidad, 0),
      a.total,
    );
  }
  for (const { guia } of a.categorias)
    assert.ok(guides.some((g) => g.id === guia));
});

test("Un aviso puede mencionar varios datos sin duplicar una categoría ni confirmar una filtración", () => {
  const caso = {
    ...rows[0],
    fecha: "2026-06-03",
    datos: ["Huellas", "Rostros", "Cédulas"],
    incidente: { estado: "confirmado" },
    filtracion: "en_investigacion",
  };
  const a = anuario([caso, { ...caso, fecha: "2025-12-01" }]);
  assert.equal(a.confirmados.length, 1);
  assert.equal(a.pendientes, 1);
  assert.equal(a.categorias.find((c) => c.guia === "biometria").cantidad, 1);
  assert.equal(a.categorias.find((c) => c.guia === "cedula").cantidad, 1);
});
