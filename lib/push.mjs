import { sendNotification } from "web-push";
import { site } from "./shared.mjs";
export function validSubscription(s) {
  try {
    const u = new URL(s.endpoint);
    return (
      u.protocol === "https:" &&
      !u.port &&
      !u.username &&
      !u.password &&
      !u.hash &&
      u.pathname.length > 8 &&
      u.href === s.endpoint &&
      u.href.length < 1800 &&
      /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)$/.test(
        u.hostname,
      ) &&
      /^[\w-]{87}$/.test(s.keys.p256dh) &&
      /^[\w-]{22}$/.test(s.keys.auth)
    );
  } catch {
    return false;
  }
}
export async function notify(sql) {
  if (!process.env.PUSH_KEYS) return 0;
  const subs =
    await sql`select endpoint,keys,max(actualizado)::text hasta,count(*) total from avisos_push join casos on visible and actualizado>desde group by endpoint,keys,desde order by desde limit 100`;
  let sent = 0;
  for (let i = 0; i < subs.length; i += 20)
    await Promise.all(
      subs.slice(i, i + 20).map(async (s) => {
        if (!validSubscription(s)) return;
        try {
          await sendNotification(
            s,
            JSON.stringify({
              body:
                "Casos nuevos o actualizados en el registro (" +
                s.total +
                "). Consulta las fuentes y el estado de cada aviso.",
            }),
            {
              timeout: 5000,
              TTL: 43200,
              vapidDetails: {
                subject: site,
                ...JSON.parse(process.env.PUSH_KEYS),
              },
            },
          );
          await sql`update avisos_push set desde=greatest(desde,${s.hasta}::timestamptz) where endpoint=${s.endpoint}`;
          sent++;
        } catch (e) {
          if ([404, 410].includes(e.statusCode))
            await sql`delete from avisos_push where endpoint=${s.endpoint}`;
        }
      }),
    );
  return sent;
}
