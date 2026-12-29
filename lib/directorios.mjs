import { entidadSlug } from "./shared.mjs";

// El sector por sí solo no distingue, por ejemplo, hospitales públicos y privados.
const instituciones = new Set([
  "registro-civil",
  "corporacion-registro-civil-de-guayaquil",
  "iess",
  "ecu-911",
  "centro-de-ciencias-forenses-de-santa-elena",
  "consejo-nacional-electoral-cne",
  "mercado-mayorista-de-ambato",
  "universidad-agraria-del-ecuador",
  "agencia-nacional-de-transito-ant",
  "segura-ep",
  "hospital-general-guasmo-sur",
  "comision-ecumenica-de-derechos-humanos-cedhu",
  "ministerio-de-salud-publica-msp",
  "corporacion-nacional-de-telecomunicaciones-cnt",
]);

export function directorio(c) {
  if (c.sector === "Comunidad") return null;
  return instituciones.has(entidadSlug(c.nombre)) ||
    ["Sector público", "Gobierno local"].includes(c.sector)
    ? "instituciones"
    : "empresas";
}

export const historial = (c) =>
  "/" + directorio(c) + "/" + entidadSlug(c.nombre);

export function directorios(rows) {
  const groups = { empresas: new Map(), instituciones: new Map() };
  for (const c of rows) {
    const tipo = directorio(c);
    if (!tipo) continue;
    const slug = entidadSlug(c.nombre);
    const group = groups[tipo].get(slug);
    if (!group) {
      groups[tipo].set(slug, {
        nombre: c.nombre,
        sector: c.sector,
        url: historial(c),
        total: 1,
        fecha: c.fecha,
      });
    } else {
      group.total++;
      if (c.fecha > group.fecha) group.fecha = c.fecha;
    }
  }
  return {
    empresas: [...groups.empresas.values()],
    instituciones: [...groups.instituciones.values()],
    counts: {
      filtraciones: rows.length,
      empresas: groups.empresas.size,
      instituciones: groups.instituciones.size,
    },
  };
}
