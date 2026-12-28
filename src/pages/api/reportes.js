import { db, aportar } from "../../../lib/store.mjs";
import { fuentePublica, slug } from "../../../lib/validate.mjs";
import { reply, read, limit } from "../../../lib/server.mjs";
export async function POST({ request: req }) {
  const b = await read(req);
  const url = typeof b?.url === "string" ? fuentePublica(b.url) : null;
  if (
    !url ||
    b.website ||
    (b.caso != null && b.caso !== "" && !slug.safeParse(b.caso).success)
  )
    return reply(
      {
        error:
          "Usa el enlace directo de una fuente admitida, sin parámetros ni datos personales.",
      },
      400,
    );
  try {
    const sql = db();
    if (!(await limit(req, sql)))
      return reply(
        { error: "Límite de envíos alcanzado. Inténtalo en una hora." },
        429,
      );
    if (
      b.caso &&
      !(await sql`select 1 from casos where id=${b.caso} and visible`).length
    )
      return reply({ error: "El caso ya no está disponible." }, 400);
    await aportar(
      sql,
      url,
      b.caso ? "correccion" : "ciudadania",
      b.caso || null,
    );
    return reply({ ok: true }, 202);
  } catch {
    return reply(
      { error: "No pudimos guardar el enlace. Vuelve a intentarlo más tarde." },
      503,
    );
  }
}
