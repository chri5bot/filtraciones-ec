import { renderAsync } from "@resvg/resvg-js";
import font from "@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf?inline";
import { casos } from "../../../lib/store.mjs";
import { fecha, gravedad } from "../../../lib/shared.mjs";
import opentype from "opentype.js";
const face = opentype.parse(
  Uint8Array.from(Buffer.from(font.split(",")[1], "base64")).buffer,
);
function line(text, x, y, size, max = 1060, color = "#19191b") {
  const fit = Math.min(size, (size * max) / face.getAdvanceWidth(text, size));
  return `<path fill="${color}" d="${face.getPath(text, x, y, fit).toPathData(2)}"/>`;
}
import { anuario } from "../../../lib/anuario.mjs";
import { huellaAnual, tintas, fondoAnual } from "../../../lib/huella-anual";
export async function GET() {
  const a = anuario(await casos());
  const { ancho, trazos } = huellaAnual(a.fichas);
  const label = (text, y, size, color = "#fff8f1") =>
    line(text, 80, y, size, 920, color);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">
 <rect width="1080" height="1920" fill="${fondoAnual}"/>
 ${label("filtraciones.ec   /   Ecuador", 122, 44, "#83e6cf")}
 ${label("La huella de 2026", 276, 109)}
 <g transform="translate(180,318) scale(1.2)" fill="none" stroke-width="${ancho}" stroke-linecap="round" stroke-linejoin="round">
 ${trazos.map((t) => `<path d="${t.d}" stroke="${t.color}"/>`).join("")}</g>
 ${label(a.total + " avisos · " + a.entidades + " entidades", 1160, 76)}
 ${label("Gravedad potencial", 1270, 46, "#bfb3ff")}
 ${a.niveles.map(({ riesgo, cantidad }, i) => label(cantidad + "   " + gravedad[riesgo], 1360 + i * 78, 53, tintas[i])).join("")}
 ${label("Último aviso del " + fecha(a.ultimoAviso, true), 1780, 39)}
 ${label("filtraciones.ec/2026", 1850, 40, "#83e6cf")}</svg>`;
  return new Response(
    (await renderAsync(svg, { font: { loadSystemFonts: false } })).asPng(),
    {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public,s-maxage=300",
      },
    },
  );
}
