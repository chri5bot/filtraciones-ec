import { casos } from "../lib/store.mjs";
import { meta, schemaGraph } from "../lib/seo.mjs";
import { absolute, marca, descripcion, fecha, ultima } from "../lib/shared.mjs";
import { History, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Flag, Help } from "../components/ui";
import Registro from "../components/Registro";
import Link from "next/link";
export const metadata = meta(
  "Filtraciones de datos en Ecuador",
  descripcion,
  "/",
);
export const revalidate = 86400;
export default async function Home() {
  const rows = await casos();
  const data = rows.map(
    ({ cronologia, alcance, accion, fuentes, revision, ...c }) => c,
  );
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: schemaGraph([
            {
              "@type": "WebSite",
              url: absolute("/"),
              name: marca,
              inLanguage: "es-EC",
              description: descripcion,
            },
            {
              "@type": "ItemList",
              name: "Registro de filtraciones y alertas en Ecuador",
              itemListElement: rows.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: absolute("/casos/" + c.id),
                name: c.nombre,
              })),
            },
          ]),
        }}
      />
      <section className="hero">
        <div className="wrap hero-in">
          <div className="art" aria-hidden="true" />
          <div className="copy">
            <div className="kicker">
              <Flag />
              Registro ciudadano independiente
            </div>
            <h1>
              Filtraciones de datos
              <br />
              en <em>Ecuador</em>
            </h1>
            <p>
              Consulta qué datos podrían estar expuestos, las instituciones
              involucradas y cómo protegerte.
            </p>
            <div className="update">
              <History size={16} />
              Actualizado el {fecha(ultima(rows))}
              <span />
              <Link href="/metodologia">
                <ShieldCheck size={16} />
                Cómo verificamos
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap">
        <Registro rows={data} />
        <Help />
      </div>
    </>
  );
}
