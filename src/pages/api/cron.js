import { auth, reply } from "../../../lib/server.mjs";
import { scan } from "../../../lib/scan.mjs";
import { db } from "../../../lib/store.mjs";
export async function GET({ request: req }) {
  if (!auth(req, process.env.CRON_SECRET))
    return reply({ error: "No autorizado" }, 401);
  const result = await scan(db());
  return reply(
    result,
    result.fuentes.every((f) => f.detectados === null) ? 502 : 200,
  );
}
