import { notFound } from "next/navigation";
import { casos } from "../../../lib/store.mjs";
import { meta, schemaGraph } from "../../../lib/seo.mjs";
import {
  absolute,
  marca,
  fecha,
  doc,
  resumenEstados,
  filtraciones,
  personas,
  aclaracion,
} from "../../../lib/shared.mjs";
import {
  Summary,
  Risk,
  Crumbs,
  Entity,
  More,
  External,
} from "../../../components/ui";
import Share from "../../../components/Share";
import {
  ArrowUpRight,
  ShieldCheck,
  FileText,
  CalendarDays,
} from "lucide-react";
import Link from "next/link";
export const revalidate = 86400;
export async function generateStaticParams() {
  return (await casos()).map(({ id }) => ({ id }));
}
async function get(params) {
  const { id } = await params;
  const c = (await casos()).find((x) => x.id === id);
  if (!c) notFound();
  return c;
}
export async function generateMetadata({ params }) {
  const c = await get(params);
  const summary =
    resumenEstados(c) +
    ". Personas afectadas · " +
    personas(c) +
    ". " +
    c.resumen;
  return meta(
    c.nombre +
      " · " +
      fecha(c.fecha) +
      " · " +
      ("Filtración de datos · " + filtraciones[c.filtracion]),
    summary.length <= 158
      ? summary
      : summary.slice(0, 157).replace(/\s+\S*$/, "") + "…",
    "/casos/" + c.id,
  );
}
export default async function Case({ params }) {
  const c = await get(params),
    url = absolute("/casos/" + c.id);
  const related = (await casos()).filter(
    (x) => x.id !== c.id && x.nombre === c.nombre,
  );
  const json = schemaGraph([
    {
      "@type": "Article",
      headline: c.nombre + " | " + c.titulo,
      description:
        resumenEstados(c) +
        ". Personas afectadas · " +
        personas(c) +
        ". " +
        c.personasAfectadas.nota,
      dateModified: c.revision,
      mainEntityOfPage: url,
      image: absolute("/portada.png"),
      author: { "@type": "Organization", name: marca, url: absolute("/") },
      citation: c.fuentes.map((f) => f.url),
      inLanguage: "es-EC",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Registro",
          item: absolute("/"),
        },
        { "@type": "ListItem", position: 2, name: c.nombre, item: url },
      ],
    },
  ]);
  return (
    <article className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: json }}
      />
      <Crumbs label={c.nombre} />
      <div className="caseTitle">
        <div>
          <div className="casehead">
            <Entity id={c.id} />

            <span>{c.sector}</span>
          </div>
          <h1>{c.nombre}</h1>
          <p>{c.titulo}</p>
        </div>
        <Share />
      </div>
      <Summary c={c} />
      <div className="split">
        <div className="article">
          <section>
            <h2>¿Qué se sabe?</h2>
            <p>{c.resumen}</p>
            <p>{c.alcance}</p>
            <h3 className="scope-title">¿A cuántas personas afecta?</h3>
            <p>{c.personasAfectadas.nota}</p>
          </section>
          <section>
            <h2>
              {doc(c)
                ? "Datos expuestos"
                : aclaracion(c)
                  ? "Información mencionada"
                  : "Datos mencionados en la alerta"}
            </h2>
            <p>
              {c.detalle}
              {/[.!?]$/.test(c.detalle) ? "" : "."}
            </p>
            {!doc(c) && (
              <div className="notice">
                {aclaracion(c)
                  ? "Esta ficha recoge una respuesta institucional. Queda fuera del recuento de exposiciones documentadas."
                  : c.filtracion === "en_investigacion"
                    ? "Se investiga si hubo una filtración. El incidente confirmado no prueba que se hayan extraído datos."
                    : "No hay evidencia suficiente para dar por confirmada la filtración de estos datos."}
              </div>
            )}
          </section>
          <section className="tip">
            <h2>
              <ShieldCheck /> ¿Qué puedes hacer?
            </h2>
            <p>{c.accion}</p>
            <More href="/guias">Ver guías de protección</More>
          </section>
          {c.cronologia.length > 0 && (
            <section>
              <h2>Cronología</h2>
              <ol className="timeline">
                {c.cronologia.map((h, i) => (
                  <li key={i}>
                    <time dateTime={h.fecha}>{fecha(h.fecha, true)}</time>
                    <p>{h.hecho}</p>
                    <External href={h.url}>Consultar fuente</External>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
        <aside className="aside">
          <div className="panel">
            <h3>Sobre este caso</h3>
            <div className="kv">
              <span>Fecha de referencia</span>
              <b>{fecha(c.fecha)}</b>
            </div>
            <div className="kv">
              <span>Riesgo estimado</span>
              <Risk c={c} />
            </div>
            <div className="kv">
              <span>Última revisión</span>
              <b>{fecha(c.revision)}</b>
            </div>
            <More href="/metodologia">Criterios de verificación</More>
          </div>
          <div className="panel">
            <h3>Fuentes y referencias</h3>
            {c.fuentes.map((f, i) => (
              <a
                className="source"
                key={i}
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <b>
                  {f.medio} <ArrowUpRight size={15} />
                </b>
                <span>{f.titulo}</span>
              </a>
            ))}
          </div>
          {related.length > 0 && (
            <div className="panel">
              <h3>Otros avisos de la misma entidad</h3>
              {related.map((x) => (
                <Link key={x.id} className="source" href={"/casos/" + x.id}>
                  <b>
                    {fecha(x.fecha)} · {resumenEstados(x)}
                  </b>
                  <span>{x.titulo}</span>
                </Link>
              ))}
            </div>
          )}
          <Link className="btn" href={"/reportar?caso=" + c.id}>
            <FileText size={16} />
            Proponer una corrección
          </Link>
        </aside>
      </div>
    </article>
  );
}
