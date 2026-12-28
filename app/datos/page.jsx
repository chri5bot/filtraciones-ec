import { meta } from "../../lib/seo.mjs";
import { absolute } from "../../lib/shared.mjs";
import { Intro } from "../../components/ui";
export const metadata = meta(
  "API y datos abiertos",
  "Consulta las fichas con fuentes en formato JSON, CSV, RSS y MCP.",
  "/datos",
);
export default function Page() {
  return (
    <>
      <Intro kicker="Para desarrolladores" title="Datos abiertos">
        Consulta el registro, reutiliza las referencias y conserva el estado de
        verificación de cada caso. Los enlaces llevan a las fuentes originales.
      </Intro>
      <div className="wrap narrow block article">
        <div className="actions">
          <a className="btn primary" href="/api/casos?formato=csv">
            Descargar CSV
          </a>
          <a className="btn" href="/api/casos">
            Abrir JSON
          </a>
          <a className="btn" href="/feed.xml">
            Canal RSS
          </a>
        </div>
        <section>
          <h2>API pública</h2>
          <p>
            Consulta por institución o categoría con <code>q</code>. Filtra por{" "}
            <code>estado</code> (documentada, sin_confirmar o aclaracion),{" "}
            <code>anio</code>, <code>sector</code> y <code>riesgo</code>. No
            envíes datos personales.
          </p>
          <p>
            <code>incidente</code> filtra por confirmado, sin_confirmar o
            descartado_por_entidad. <code>filtracion</code> admite documentada,
            en_investigacion, sin_confirmar o descartada_por_entidad. El filtro
            histórico <code>estado=sin_confirmar</code> incluye los casos en
            investigación.
          </p>
          <p>
            El objeto <code>incidente</code> describe el tipo y estado del
            hecho. Si <code>personasAfectadas.total</code> es <code>null</code>,
            no hay cifra verificada. Consulta{" "}
            <code>personasAfectadas.nota</code> para distinguir personas,
            registros y cuentas.
          </p>
          {[
            "/api/casos",
            "/api/casos?estado=documentada&anio=2021",
            "/api/casos?incidente=confirmado&filtracion=en_investigacion",
            "/api/casos?q=cedula",
          ].map((p) => (
            <a className="code" key={p} href={p}>
              GET {p}
            </a>
          ))}
          <p>
            Para una ficha individual, agrega su identificador al final de{" "}
            <code>/api/casos/</code>.
          </p>
        </section>
        <section>
          <h2>Conectar por MCP</h2>
          <p>
            Servidor de solo lectura mediante HTTP. La herramienta{" "}
            <code>buscar_casos</code> admite q, estado, incidente, filtracion y
            anio. Devuelve hasta 30 resultados por consulta.
          </p>
          <code className="code">
            codex mcp add filtraciones-ec --url {absolute("/api/mcp")}
          </code>
        </section>
      </div>
    </>
  );
}
