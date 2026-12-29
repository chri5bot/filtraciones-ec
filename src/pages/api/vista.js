import { db } from "../../../lib/store.mjs";
import { read } from "../../../lib/server.mjs";
import { validaVista, origenPermitido } from "../../../lib/vistas.mjs";
export async function POST({ request }) {
  if (!origenPermitido(request)) return new Response(null, { status: 403 });
  const data = await read(request, 400);
  if (!validaVista(data)) return new Response(null, { status: 400 });
  const sql = db();
  await sql`insert into vistas_minuto(minuto,pagina,origen) values(date_trunc('minute',now()),${data.pagina},${data.origen})
 on conflict (minuto,pagina,origen) do update set vistas=vistas_minuto.vistas+1`;
  return new Response(null, { status: 204 });
}
