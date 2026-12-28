import { casos } from "../../lib/store.mjs";
import {
  absolute,
  resumenEstados,
  personas,
  marca,
  descripcion,
} from "../../lib/shared.mjs";
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export async function GET() {
  const rows = await casos();
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?><rss version="2.0"><channel><title>${marca}</title><description>${descripcion}</description><link>${absolute("/")}</link><language>es-EC</language>${rows
      .map((c) => {
        const url = absolute("/casos/" + c.id);
        return (
          "<item><title>" +
          escape(resumenEstados(c)) +
          " · " +
          escape(c.nombre) +
          "</title><link>" +
          url +
          "</link><guid>" +
          url +
          "</guid><description>" +
          escape(
            "Personas afectadas · " +
              personas(c) +
              ". " +
              c.personasAfectadas.nota +
              " " +
              c.resumen,
          ) +
          "</description><pubDate>" +
          new Date(c.fecha + "T12:00:00Z").toUTCString() +
          "</pubDate></item>"
        );
      })
      .join("")}</channel></rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public,s-maxage=600",
      },
    },
  );
}
