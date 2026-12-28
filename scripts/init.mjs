import { readFileSync } from "node:fs";
import { db } from "../lib/store.mjs";
import datos from "../data.json" with { type: "json" };
const sql = db();
await sql.transaction(
  readFileSync("schema.sql", "utf8")
    .trim()
    .split(";\n")
    .map((s) => sql.query(s, [])),
);
await sql`insert into casos(id,ficha) select x->>'id',x from jsonb_array_elements(${JSON.stringify(datos)}::jsonb) x on conflict do nothing`;
console.log("Registro inicializado");
