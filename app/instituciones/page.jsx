import { casos } from "../../lib/store.mjs";
import { meta } from "../../lib/seo.mjs";
import { Intro } from "../../components/ui";
import Directory from "./Directory";
export const metadata = meta(
  "Instituciones y empresas",
  "Consulta los reportes por organización en Ecuador y guarda las que te interesan en este dispositivo.",
  "/instituciones",
);
export const revalidate = 86400;
export default async function Page() {
  const groups = {};
  for (const c of await casos()) {
    if (c.sector === "Comunidad") continue;
    const key = c.nombre.toLowerCase();
    if (!Object.hasOwn(groups, key))
      Object.defineProperty(groups, key, {
        value: { nombre: c.nombre, sector: c.sector, items: [] },
        enumerable: true,
      });
    groups[key].items.push({
      id: c.id,
      estado: c.estado,
      incidente: c.incidente,
      filtracion: c.filtracion,
      fecha: c.fecha,
      titulo: c.titulo,
    });
  }
  return (
    <>
      <Intro kicker="Directorio" title="Instituciones y empresas">
        Encuentra a las organizaciones mencionadas en el registro. Una mención
        no implica responsabilidad. Guarda las que te interesan en este
        dispositivo.
      </Intro>
      <Directory
        groups={Object.values(groups).sort((a, b) =>
          a.nombre.localeCompare(b.nombre, "es"),
        )}
      />
    </>
  );
}
