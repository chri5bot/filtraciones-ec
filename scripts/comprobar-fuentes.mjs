import { consultar } from "../lib/monitor.mjs";
const { fuentes } = await consultar();
for (const f of fuentes)
  console.log("REVISIÓN", f.fuente, f.detectados ?? f.motivo);
console.log(
  "Canales legibles",
  fuentes.filter((f) => f.detectados !== null).length,
  "de",
  fuentes.length,
);
