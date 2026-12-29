import { renderAsync } from "@resvg/resvg-js";
import font from "@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf?inline";
import { casos } from "../../../lib/store.mjs";
import { fecha, filtraciones, gravedad } from "../../../lib/shared.mjs";
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export async function GET({ params }) {
  const c = (await casos()).find((c) => c.id === params.id);
  if (!c) return new Response(null, { status: 404 });
  const lines = c.nombre.match(/.{1,23}(?:\s|$)|.{1,23}/gu) || [];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#faf9f6"/><path fill="#ffd141" d="M0 0H600V18H0Z"/><path fill="#1746a0" d="M600 0H900V18H600Z"/><path fill="#c52a24" d="M900 0H1200V18H900Z"/><g fill="#19191b" font-family="Inter" font-weight="600"><text x="70" y="104" font-size="42">filtraciones.ec</text><text x="1120" y="104" text-anchor="end" font-size="30">${fecha(c.fecha)}</text>${lines
    .slice(0, 3)
    .map(
      (s, i) =>
        `<text x="70" y="${225 + 72 * i}" font-size="57">${esc(s)}</text>`,
    )
    .join(
      "",
    )}${lines.length < 3 ? `<text x="70" y="369" font-size="29">${esc(c.titulo.length > 58 ? c.titulo.slice(0, 55) + "…" : c.titulo)}</text>` : ""}<text x="70" y="475" font-size="39" fill="#af211d">Gravedad potencial · ${gravedad[c.riesgo]}</text><text x="70" y="549" font-size="37">Filtración · ${filtraciones[c.filtracion]}</text></g></svg>`;
  return new Response(
    (
      await renderAsync(svg, {
        font: {
          loadSystemFonts: false,
          fontBuffers: [Buffer.from(font.split(",")[1], "base64")],
        },
      })
    ).asPng(),
    {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public,s-maxage=300",
      },
    },
  );
}
