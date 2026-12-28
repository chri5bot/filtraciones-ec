import { neon } from "@neondatabase/serverless";
import { cache } from "react";
import seeds from "../data.json" with { type: "json" };
export function db() {
  if (!process.env.DATABASE_URL) throw Error("Falta conexión de datos");
  return neon(process.env.DATABASE_URL, {
    fetchOptions: {
      get signal() {
        return AbortSignal.timeout(12500);
      },
    },
  });
}
export const casos = cache(async () => {
  if (!process.env.DATABASE_URL) {
    if (process.env.VERCEL_ENV === "production")
      throw Error("DATABASE_URL requerida");
    return seeds.toSorted((a, b) => b.fecha.localeCompare(a.fecha));
  }
  return (
    await db()`select ficha from casos where visible order by ficha->>'fecha' desc, id`
  ).map((r) => r.ficha);
});
export async function guardar(sql, ficha, version, visible) {
  if (version === 0)
    return sql`insert into casos(id,ficha,visible) values(${ficha.id},${JSON.stringify(ficha)}::jsonb,${visible}) on conflict do nothing returning version`;
  return sql`update casos set ficha=${JSON.stringify(ficha)}::jsonb, visible=${visible}, version=version+1,actualizado=now() where id=${ficha.id} and version=${version} returning version`;
}
export async function aportar(sql, url, origen, caso = null) {
  return sql`insert into aportes(url,origen,caso) values (${url},${origen},${caso}) on conflict do nothing returning id`;
}
