import { casos } from "../../../../lib/store.mjs";
import { api } from "../../../../lib/server.mjs";
export async function GET(req, { params }) {
  const { id } = await params,
    c = (await casos()).find((x) => x.id === id);
  return c ? api(c) : api({ error: "Caso no encontrado" }, 404);
}
