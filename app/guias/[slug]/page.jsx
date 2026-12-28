import { notFound } from "next/navigation";
import { guides } from "../../../lib/guias.mjs";
import { meta, schemaGraph } from "../../../lib/seo.mjs";
import { Crumbs, External, More } from "../../../components/ui";
import { absolute } from "../../../lib/shared.mjs";
export const generateStaticParams = () => guides.map((g) => ({ slug: g.id }));
async function find(params) {
  const { slug } = await params;
  return guides.find((g) => g.id === slug) || notFound();
}
export async function generateMetadata({ params }) {
  const g = await find(params);
  return meta(g.title, g.summary, "/guias/" + g.id);
}
export default async function Guide({ params }) {
  const g = await find(params);
  return (
    <article className="wrap narrow">
      <Crumbs href="/guias" section="Qué hacer" label={g.name} />
      <h1>{g.title}</h1>
      <p className="lead">{g.summary}</p>
      <div className="article block">
        {g.steps.map(([t, p], i) => (
          <section key={t}>
            <h2>
              <em>0{i + 1}.</em> {t}
            </h2>
            <p>{p}</p>
          </section>
        ))}
        <div className="panel">
          <h3>Para saber más</h3>
          {g.links.map(([name, url]) => (
            <div key={url}>
              <External href={url}>{name}</External>
            </div>
          ))}
        </div>
        <More href="/guias">Ver todas las guías</More>
      </div>
    </article>
  );
}
