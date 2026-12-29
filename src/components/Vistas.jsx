import { useEffect, useState } from "react";
const labels = {
  directo: "Directo o desconocido",
  interno: "Navegación interna",
  google: "Google",
  x: "X / Twitter",
  facebook: "Facebook",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  linkedin: "LinkedIn",
  otros: "Otros sitios",
};
function Serie({ titulo, datos, nombres = {} }) {
  const max = Math.max(1, ...(datos ?? []).map((x) => x.total));
  return (
    <div className="vistasSerie">
      <h3>{titulo}</h3>
      {!datos?.length && <p>Sin vistas registradas.</p>}
      {datos?.map(({ etiqueta, total }) => (
        <div className="vistasDato" key={etiqueta}>
          {etiqueta.startsWith("/casos/") ? (
            <a href={etiqueta}>{nombres[etiqueta] || etiqueta.slice(7)}</a>
          ) : (
            <span>{labels[etiqueta] || etiqueta}</span>
          )}
          <b>{total.toLocaleString("es-EC")}</b>
          <meter aria-label={etiqueta} min={0} max={max} value={total} />
        </div>
      ))}
    </div>
  );
}
function Presencia({ action }) {
  const [total, setTotal] = useState();
  useEffect(() => {
    let active = true;
    async function refresh() {
      if (document.hidden) return;
      try {
        const result = await action({ accion: "presencia" });
        if (active) setTotal(result.total);
      } catch {
        if (active) setTotal(null);
      }
    }
    refresh();
    const timer = setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [action]);
  return (
    <div className="presencia" role="status">
      <strong>{total?.toLocaleString("es-EC") ?? "—"}</strong>
      <div>
        <b>{total === 1 ? "Usuario en línea" : "Usuarios en línea"}</b>
        <p>
          {total === null
            ? "Dato no disponible"
            : "Estimación de los últimos 90 segundos"}
        </p>
      </div>
    </div>
  );
}

export default function Vistas({ action, casos }) {
  const [data, set] = useState(null),
    [loading, busy] = useState(false),
    [error, warn] = useState(false);
  const nombres = Object.fromEntries(
    casos
      .filter((c) => c.visible)
      .map(({ ficha: c }) => ["/casos/" + c.id, c.nombre + " · " + c.titulo]),
  );
  async function cargar() {
    busy(true);
    warn(false);
    try {
      set(await action({ accion: "vistas" }));
    } catch {
      warn(true);
    } finally {
      busy(false);
    }
  }
  return (
    <section id="vistas">
      <Presencia action={action} />
      <h2>Páginas vistas</h2>
      <p>
        Cada carga visible cuenta una vez. Las recargas suman otra vista. No
        identificamos personas. Hora de Ecuador continental.
      </p>
      <button className="btn" disabled={loading} onClick={cargar}>
        {loading
          ? "Consultando…"
          : data
            ? "Actualizar vistas"
            : "Ver estadísticas privadas"}
      </button>
      {error && <p role="alert">No se pudieron consultar las vistas.</p>}
      {data && (
        <>
          <p role="status">
            Corte del {data.corte} · Se incluye el minuto en curso.
          </p>
          <div className="vistasTotales">
            {[
              ["cinco", "Últimos 5 min"],
              ["treinta", "Últimos 30 min"],
              ["hoy", "Hoy"],
              ["mes", "Este mes"],
            ].map(([key, text]) => (
              <div key={key}>
                <strong>{data.totales[key].toLocaleString("es-EC")}</strong>
                {text}
              </div>
            ))}
          </div>
          <div className="vistasGrid">
            <Serie
              titulo="Casos más vistos · 30 días"
              datos={data.casos}
              nombres={nombres}
            />
            <Serie titulo="Procedencia · 30 días" datos={data.origenes} />
          </div>
          <details>
            <summary>Ver evolución por hora y día</summary>
            <div className="vistasGrid">
              <Serie titulo="Últimas 24 horas" datos={data.horas} />
              <Serie titulo="Últimos 30 días" datos={data.dias} />
            </div>
          </details>
        </>
      )}
    </section>
  );
}
