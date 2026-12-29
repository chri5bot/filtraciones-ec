export const campos = {
  riesgo: "gravedad",
  motivoGravedad: "gravedad",
  fuentes: "fuentes",
  analisis: "análisis",
  cronologia: "cronología",
  incidente: "incidente",
  filtracion: "estado de la filtración",
  alcance: "alcance",
  accion: "recomendaciones",
  datos: "datos",
  personasAfectadas: "personas afectadas",
  detalle: "detalle",
  resumen: "resumen",
  titulo: "título",
};
export const cambiosTexto = (lista) =>
  new Intl.ListFormat("es").format([
    ...new Set(lista.map((k) => campos[k] || "ficha")),
  ]);
export const fechaCambio = (f) =>
  new Date(f).toLocaleString("es-EC", {
    timeZone: "America/Guayaquil",
    dateStyle: "medium",
    timeStyle: "short",
  });
// Dates refer to specific published milestones. Keep missing dates explicit.
export const tiempos = {
  "registro-civil-diciembre-2026": ["2026-12-26", "2026-12-26", "2026-12-27"],
  "nestle-ecuador-2026": [null, "2026-12-10", "2026-12-11"],
  "registro-civil-guayaquil-2026": ["2026-11-26", "2026-11-27", "2026-11-27"],
  "registro-civil-2026": [null, "2026-05-04", "2026-05-05"],
  "ant-2026": [null, "2026-04-03", "2026-04-28"],
  "ecu-911-funerarias-2024": [null, "2024-05-17", "2024-05-17"],
  "ministerio-salud-covid-2021": ["2021-07-25", "2021-07-26", "2021-07-27"],
  "cnt-2021": ["2021-07-14", null, "2021-07-22"],
  "cooperativas-2026": [null, "2026-05-17", "2026-05-18"],
  "segura-ep-2026": [null, "2026-02-18", "2026-02-18"],
  "universidad-agraria-2026": [null, "2026-04-28", "2026-04-28"],
  "ministerio-salud-2023": [null, null, "2023-03-06"],
  "cne-padron-2026": [null, "2026-06-06", "2026-06-06"],
  "iess-prestadores-2026": [null, "2026-10-20", "2026-10-20"],
  "proveedor-pichincha-miles-2021": [null, null, "2021-02-18"],
  "facebook-2021": [null, null, "2021-04-06"],
};
export const roles = {
  hecho: "Incidente",
  deteccion: "Detección interna",
  aviso: "Primer aviso",
  respuesta: "Respuesta pública",
  investigacion: "Investigación",
  medida: "Medida correctiva",
  sancion: "Sanción o multa",
};
