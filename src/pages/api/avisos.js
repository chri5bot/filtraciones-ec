import { db } from "../../../lib/store.mjs";
import { reply, read, limit } from "../../../lib/server.mjs";
import { validSubscription } from "../../../lib/push.mjs";
export function GET() {
  return reply({
    publicKey: process.env.PUSH_KEYS
      ? JSON.parse(process.env.PUSH_KEYS).publicKey
      : null,
  });
}
export async function POST({ request }) {
  const s = await read(request);
  if (!validSubscription(s))
    return reply({ error: "Suscripción inválida" }, 400);
  if (!process.env.PUSH_KEYS) return reply({}, 503);
  const sql = db();
  if (s.baja)
    await sql`delete from avisos_push where endpoint=${s.endpoint} and keys->>'auth'=${s.keys.auth}`;
  else {
    if (!(await limit(request, sql))) return reply({}, 429);
    await sql`insert into avisos_push(endpoint,keys) values(${s.endpoint},${JSON.stringify({ auth: s.keys.auth, p256dh: s.keys.p256dh })}::jsonb) on conflict do nothing`;
  }
  return reply({ ok: true });
}
