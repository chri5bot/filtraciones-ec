import { casos } from "../../../lib/store.mjs";
import { doc, ultima } from "../../../lib/shared.mjs";
import { reply } from "../../../lib/server.mjs";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const rows = await casos();
    return reply({
      ok: true,
      total: rows.length,
      incidentesConfirmados: rows.filter(
        (c) => c.incidente.estado === "confirmado",
      ).length,
      enInvestigacion: rows.filter((c) => c.filtracion === "en_investigacion")
        .length,
      documentadas: rows.filter(doc).length,
      sinConfirmar: rows.filter((c) => c.estado === "sin_confirmar").length,
      aclaraciones: rows.filter((c) => c.estado === "aclaracion").length,
      actualizado: ultima(rows),
      persistencia: !!process.env.DATABASE_URL,
    });
  } catch {
    return reply({ ok: false }, 503);
  }
}
