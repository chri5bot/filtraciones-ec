import { casos } from "../../lib/store.mjs";
import { meta } from "../../lib/seo.mjs";
import { doc, infografia, portal, fecha, ultima } from "../../lib/shared.mjs";
import { Intro, More, External } from "../../components/ui";
export const metadata = meta(
  "Estadísticas de filtraciones en Ecuador",
  "Explora las cifras del registro por año y datos mencionados. Compara su alcance con los informes oficiales de EcuCERT.",
  "/estadisticas",
);
export const revalidate = 86400;
export default async function Stats() {
  const rows = await casos(),
    docs = rows.filter(doc),
    years = [...new Set(rows.map((c) => c.fecha.slice(0, 4)))].sort().reverse();
  const series = years.map((y) => [
    y,
    ...[
      "documentada",
      "sin_confirmar",
      "descartada_por_entidad",
      "en_investigacion",
    ].map(
      (b) =>
        rows.filter((c) => c.filtracion === b && c.fecha.startsWith(y)).length,
    ),
  ]);
  const max = Math.max(1, ...series.map(([, a, b, c, d]) => a + b + c + d));
  const grouped = Object.entries(
    Object.groupBy(
      docs.flatMap((c) => c.datos),
      (v) => v,
    ),
  ).sort((a, b) => b[1].length - a[1].length);
  return (
    <>
      <Intro kicker="Estadísticas" title="El registro en cifras">
        Estos datos corresponden a nuestra selección de casos con fuentes
        públicas, revisada al {fecha(ultima(rows), true)}. Una ficha puede
        mencionar varias categorías de datos.
      </Intro>
      <div className="wrap block">
        <h2>Estado de las filtraciones</h2>
        <p className="statNote">
          De {rows.length} fichas,{" "}
          {rows.filter((c) => c.incidente.estado === "confirmado").length}{" "}
          registran un incidente confirmado. En{" "}
          {
            rows.filter((c) => c.incidente.estado === "confirmado" && !doc(c))
              .length
          }{" "}
          de esos casos no se ha acreditado una filtración de datos.
        </p>
        <div className="cards stats">
          {[
            [docs.length, "Filtraciones documentadas"],
            [
              rows.filter((c) => c.filtracion === "en_investigacion").length,
              "Filtraciones en investigación",
            ],
            [
              rows.filter((c) => c.filtracion === "sin_confirmar").length,
              "Filtraciones sin confirmar",
            ],
            [
              rows.filter((c) => c.filtracion === "descartada_por_entidad")
                .length,
              "Descartadas por la entidad",
            ],
          ].map(([n, t]) => (
            <div className="panel" key={t}>
              <b>{n}</b>
              <p>{t}</p>
            </div>
          ))}
        </div>
        <div className="cards pair">
          <section className="panel">
            <h2>Filtraciones y alertas por año</h2>
            <div className="legend">
              <span>Documentadas</span>
              <span>Sin confirmar</span>
              <span>Descartadas por la entidad</span>
              <span>En investigación</span>
            </div>
            {series.map(([y, a, b, c, d]) => (
              <div className="plot" key={y}>
                <b>{y}</b>
                <div
                  aria-label={
                    a +
                    " documentadas, " +
                    b +
                    " sin confirmar, " +
                    c +
                    " descartadas por la entidad y " +
                    d +
                    " en investigación"
                  }
                  role="img"
                >
                  <span style={{ width: (a / max) * 100 + "%" }} />
                  <span style={{ width: (b / max) * 100 + "%" }} />
                  <span style={{ width: (c / max) * 100 + "%" }} />
                  <span style={{ width: (d / max) * 100 + "%" }} />
                </div>
                {a + b + c + d}
              </div>
            ))}
            <More href="/datos">Descargar el registro</More>{" "}
            <More href="/metodologia#otros-avisos">
              Otros reportes revisados
            </More>
          </section>
          <section className="panel">
            <h2>Datos expuestos</h2>
            <p>Solo en exposiciones documentadas.</p>
            {grouped.map(([k, v]) => (
              <div key={k} className="kv">
                <span>{k}</span>
                <b>{v.length}</b>
              </div>
            ))}
          </section>
        </div>
        <section className="tip block">
          <h2>Estadística nacional de EcuCERT</h2>
          <p>
            En 2025, EcuCERT reportó <strong>32 filtraciones de datos</strong>.
            El informe no identifica a cada organización ni distingue cuántas
            filtraciones incluyeron datos personales. Es un recuento
            independiente que no se suma a nuestras fichas.
          </p>
          <External href={infografia}>Informe anual 2025 (PDF)</External> ·{" "}
          <External href={portal}>Archivo de EcuCERT</External>
        </section>
      </div>
    </>
  );
}
