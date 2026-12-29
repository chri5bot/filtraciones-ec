import { directorio } from "./directorios.mjs";
import { gravedad } from "./shared.mjs";

const categorias = [
  [
    "Cédula e identidad",
    "cedula",
    ["Identidad", "Cédulas", "Fotos de cédula", "Nombres", "Padrón electoral"],
  ],
  ["Pagos y facturación", "cuentas-bancarias", ["Pagos", "Facturación"]],
  [
    "Datos de salud",
    "datos-privados",
    ["Historia clínica", "Resultados de laboratorio", "Datos de salud"],
  ],
  ["Huellas y rostros", "biometria", ["Biometría", "Huellas", "Rostros"]],
  ["Datos de contacto", "telefono-y-correo", ["Contacto"]],
  ["Audio y video", "datos-privados", ["Audios", "Videovigilancia"]],
];

export function anuario(rows) {
  const niveles = Object.keys(gravedad);
  const fichas = rows
    .filter((c) => c.fecha.startsWith("2026-"))
    .sort((a, b) => niveles.indexOf(a.riesgo) - niveles.indexOf(b.riesgo));
  const entidades = new Map(fichas.map((c) => [c.nombre, c]));
  const meses = Array.from({ length: 12 }, (_, i) =>
    fichas
      .filter((c) => Number(c.fecha.slice(5, 7)) === i + 1)
      .sort((a, b) => b.fecha.localeCompare(a.fecha)),
  );
  const contar = (fn) => fichas.filter(fn).length;
  const pendientes = contar((c) =>
    ["sin_confirmar", "en_investigacion"].includes(c.filtracion),
  );
  return {
    fichas,
    meses,
    pendientes,
    total: fichas.length,
    maximo: Math.max(...meses.map((m) => m.length)),
    ultimoAviso: fichas
      .map((c) => c.fecha)
      .sort()
      .at(-1),
    entidades: entidades.size,
    empresas: [...entidades.values()].filter(
      (c) => directorio(c) === "empresas",
    ).length,
    instituciones: [...entidades.values()].filter(
      (c) => directorio(c) === "instituciones",
    ).length,
    reiteradas: [...entidades.keys()].filter(
      (nombre) => contar((c) => c.nombre === nombre) > 1,
    ).length,
    niveles: niveles.map((riesgo) => ({
      riesgo,
      cantidad: contar((c) => c.riesgo === riesgo),
    })),
    sectores: [...new Set(fichas.map((c) => c.sector))]
      .map((sector) => ({
        sector,
        cantidad: contar((c) => c.sector === sector),
      }))
      .sort(
        (a, b) =>
          b.cantidad - a.cantidad || a.sector.localeCompare(b.sector, "es"),
      ),
    categorias: categorias
      .map(([dato, guia, tipos]) => ({
        dato,
        guia,
        cantidad: contar((c) => c.datos.some((d) => tipos.includes(d))),
      }))
      .sort((a, b) => b.cantidad - a.cantidad),
    confirmados: fichas.filter((c) => c.incidente.estado === "confirmado"),
    estados: [
      {
        nombre: "Documentada",
        cantidad: contar((c) => c.filtracion === "documentada"),
      },
      { nombre: "Por confirmar", cantidad: pendientes },
      {
        nombre: "Descartada por la entidad",
        cantidad: contar((c) => c.filtracion === "descartada_por_entidad"),
      },
    ],
  };
}
