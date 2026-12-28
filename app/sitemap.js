import { casos } from "../lib/store.mjs";
import { absolute, ultima } from "../lib/shared.mjs";
import { guides } from "../lib/guias.mjs";
export const revalidate = 86400;
export default async function sitemap() {
  const data = await casos();
  return [
    ...["/", "/estadisticas", "/instituciones"].map((p) => ({
      url: absolute(p),
      lastModified: ultima(data),
    })),
    ...[
      "/metodologia",
      "/guias",
      "/datos",
      "/reportar",
      "/privacidad",
      ...guides.map((g) => "/guias/" + g.id),
    ].map((p) => ({ url: absolute(p) })),
    ...data.map((c) => ({
      url: absolute("/casos/" + c.id),
      lastModified: c.revision,
    })),
  ];
}
