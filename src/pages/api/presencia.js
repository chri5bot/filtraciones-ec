import { db } from "../../../lib/store.mjs";
import { read, reply } from "../../../lib/server.mjs";
import { marcarPresencia, origenPermitido } from "../../../lib/vistas.mjs";

export async function POST({ request }) {
  if (!origenPermitido(request)) return new Response(null, { status: 403 });
  const data = await read(request, 80);
  if (
    typeof data?.id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(
      data.id,
    )
  )
    return new Response(null, { status: 400 });
  return reply({ total: await marcarPresencia(db(), data.id) });
}
