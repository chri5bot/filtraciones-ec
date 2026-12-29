import Vistas from "./Vistas";
import { roles } from "../../lib/observatorio.mjs";
import { useState, useRef, useCallback } from "react";
import {
  fecha,
  diasEC,
  incidentes,
  filtraciones,
  grupo,
  gravedad,
} from "../../lib/shared.mjs";
import { External } from "./ui";
const source = { medio: "", titulo: "", url: "" };
const template = () => ({
  visible: false,
  version: 0,
  ficha: {
    id: "",
    nombre: "",
    titulo: "",
    fecha: diasEC(),
    sector: "",
    estado: "sin_confirmar",
    incidente: { tipo: "", estado: "sin_confirmar" },
    filtracion: "sin_confirmar",
    personasAfectadas: { total: null, nota: "" },
    riesgo: "",
    motivoGravedad: "",
    datos: [],
    detalle: "",
    resumen: "",
    alcance: "",
    accion: "",
    fuentes: [source],
    cronologia: [],
  },
});
export default function Panel() {
  const key = useRef("");
  const [state, show] = useState(null),
    [edit, open] = useState(null),
    [error, warn] = useState(""),
    [busy, lock] = useState(false),
    [msg, say] = useState("");
  const action = useCallback(async (body) => {
    const r = await fetch("/api/editor", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key.current,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (r.status === 401) {
      key.current = "";
      show(null);
      open(null);
    }
    const data = await r.json();
    if (!r.ok) throw Error(data.error);
    return data;
  }, []);
  async function update(body, message = "") {
    warn("");
    say("");
    lock(true);
    try {
      if (body) {
        const out = await action(body);
        if (body.accion === "monitor") {
          const details = out.fuentes
            .map((f) => f.fuente + " · " + (f.detectados ?? "no disponible"))
            .join(" / ");
          message =
            "Enlaces nuevos en la bandeja · " +
            out.nuevos +
            ". Titulares detectados por fuente · " +
            details;
        }
      }
      show(await action({ accion: "leer" }));
      open(null);
      say(message);
      window.scrollTo(0, 0);
    } catch (e) {
      warn(e.message);
    } finally {
      lock(false);
    }
  }
  const c = edit?.ficha;
  const incidente = c?.incidente ?? { tipo: "", estado: "sin_confirmar" };
  const personas = c?.personasAfectadas ?? { total: null, nota: "" };
  const analisis = c?.analisis ?? [];
  function patch(p) {
    open({ ...edit, ficha: { ...c, ...p } });
  }
  function item(k, i, p) {
    if (k === "fuentes" && "url" in p && c.fuentes[i].url) {
      const replace = (url) => (url === c.fuentes[i].url ? p.url : url);
      patch({
        fuentes: c.fuentes.map((v, j) => (i === j ? { ...v, ...p } : v)),
        analisis: analisis.map((b) => ({
          ...b,
          referencias: b.referencias.map(replace),
        })),
        cronologia: c.cronologia.map((h) => ({ ...h, url: replace(h.url) })),
      });
      return;
    }
    patch({ [k]: c[k].map((v, j) => (j === i ? { ...v, ...p } : v)) });
  }
  if (!state)
    return (
      <form
        className="panel block form"
        onSubmit={(e) => {
          e.preventDefault();
          key.current = new FormData(e.currentTarget).get("key").trim();
          update();
        }}
      >
        <label>
          Clave de edición
          <input
            name="key"
            type="password"
            required
            autoComplete="current-password"
          />
        </label>
        <button className="btn primary" disabled={busy}>
          Entrar
        </button>
        {error && <p role="alert">{error}</p>}
      </form>
    );
  if (!edit)
    return (
      <div className="article block">
        <div className="actions">
          <button className="btn primary" onClick={() => open(template())}>
            Nuevo caso
          </button>
          <button className="btn" onClick={() => update()} disabled={busy}>
            {busy ? "Consultando…" : "Actualizar"}
          </button>
          <button
            className="btn"
            onClick={() => update({ accion: "monitor" })}
            disabled={busy}
          >
            Buscar noticias
          </button>
          <button
            className="btn"
            onClick={() => {
              key.current = "";
              show(null);
              say("");
              warn("");
            }}
          >
            Salir
          </button>
        </div>
        {error && <p role="alert">{error}</p>}
        {msg && <p role="status">{msg}</p>}
        <Vistas action={action} casos={state.casos} />
        <section>
          <h2>Monitor de noticias</h2>
          <p>
            Se ejecuta a las 07:30 y 14:30 de Ecuador continental. Los enlaces
            pasan por revisión antes de publicar.
          </p>
          <details>
            <summary>Fuentes de consulta manual</summary>
            <p>
              Algunos portales restringen las consultas automáticas. Revisa
              directamente sus publicaciones cuando busques novedades.
            </p>
            <div className="actions">
              <External href="https://www.ecuavisa.com/tema/filtracion-de-datos-t110765">
                Ecuavisa
              </External>
              <External href="https://www.lahora.com.ec/">La Hora</External>
              <External href="https://www.nestle.com.ec/es/media">
                Nestlé Ecuador
              </External>
            </div>
          </details>
          {state.monitor ? (
            <>
              <p>
                Última consulta el{" "}
                {new Date(state.monitor.fecha).toLocaleString("es-EC", {
                  timeZone: "America/Guayaquil",
                })}{" "}
                · {state.monitor.nuevos} enlaces nuevos.
              </p>
              <details>
                <summary>
                  Canales disponibles (
                  {
                    state.monitor.fuentes.filter((f) => f.detectados !== null)
                      .length
                  }
                  /{state.monitor.fuentes.length})
                </summary>
                {state.monitor.fuentes.map((f, i) => (
                  <div key={i} className="kv">
                    <span>{f.fuente}</span>
                    <b>
                      {f.detectados === null
                        ? f.motivo || "Sin respuesta"
                        : f.detectados + " encontrados"}
                    </b>
                  </div>
                ))}
              </details>
            </>
          ) : (
            <p>
              Pulsa «Buscar noticias» para consultar las fuentes y guardar el
              primer informe de esta versión.
            </p>
          )}
        </section>
        <section>
          <h2>Fuentes pendientes ({state.aportes.length})</h2>
          {!state.aportes.length && <p>No hay aportes pendientes.</p>}
          {state.aportes.map((a) => (
            <div className="panel suggestion" key={a.id}>
              <b>
                {a.origen} · {a.caso || "Nuevo caso"} ·{" "}
                {new Date(a.creado).toLocaleDateString("es-EC", {
                  timeZone: "America/Guayaquil",
                })}
              </b>
              <p>
                <External href={a.url}>{a.url}</External>
              </p>
              <div className="actions">
                <button
                  className="btn"
                  onClick={() => {
                    const linked = state.casos.find(
                      (item) => item.ficha.id === a.caso,
                    );
                    const draft = linked ? structuredClone(linked) : template();
                    const f = { ...source, url: a.url };
                    if (!linked) draft.ficha.fuentes = [f];
                    else if (!draft.ficha.fuentes.some((x) => x.url === a.url))
                      draft.ficha.fuentes.push(f);
                    open(draft);
                  }}
                >
                  Preparar ficha
                </button>
                <button
                  className="btn"
                  disabled={busy}
                  onClick={() =>
                    update({ accion: "revisar", id: a.id }, "Fuente revisada")
                  }
                >
                  Marcar como revisada
                </button>
              </div>
            </div>
          ))}
        </section>
        <section>
          <h2>Fichas y borradores</h2>
          {state.casos.map((o) => (
            <div className="kv" key={o.ficha.id}>
              <span>
                {o.ficha.nombre} · {fecha(o.ficha.fecha)} ·{" "}
                {o.visible ? "Pública" : "Borrador"}
              </span>
              <button
                className="btn"
                onClick={() => {
                  open(o);
                  window.scrollTo(0, 0);
                }}
              >
                Editar
              </button>
            </div>
          ))}
        </section>
      </div>
    );
  return (
    <form
      className="form block panel"
      onSubmit={(e) => {
        e.preventDefault();
        if (
          (edit.visible || edit.version > 0) &&
          !confirm(
            edit.visible
              ? "¿Publicar esta versión?"
              : "¿Guardar como borrador fuera del registro público?",
          )
        )
          return;
        update(
          {
            accion: "guardar",
            ...edit,
            ficha: {
              ...c,
              datos: c.datos.map((s) => s.trim()).filter(Boolean),
            },
          },
          "Cambios guardados.",
        );
      }}
    >
      <h2>{edit.version ? "Editar ficha" : "Preparar nueva ficha"}</h2>
      <label>
        Identificador de URL (ej. entidad-2026)
        <input
          required
          disabled={edit.version > 0}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          value={c.id}
          onChange={(e) => patch({ id: e.target.value })}
        />
      </label>
      {[
        ["nombre", "Nombre"],
        ["sector", "Sector"],
        ["titulo", "Título descriptivo"],
        ["fecha", "Fecha de referencia"],
      ].map(([k, t]) => (
        <label key={k}>
          {t}
          <input
            required
            type={k === "fecha" ? "date" : "text"}
            max={k === "fecha" ? diasEC() : undefined}
            value={c[k]}
            onChange={(e) => patch({ [k]: e.target.value })}
          />
        </label>
      ))}
      <h3>Verificación del caso</h3>
      <label>
        Tipo de incidente (p. ej. Ciberataque)
        <input
          required
          maxLength={60}
          value={incidente.tipo}
          onChange={(e) =>
            patch({ incidente: { ...incidente, tipo: e.target.value } })
          }
        />
      </label>
      <label>
        Estado del incidente
        <select
          required
          value={incidente.estado}
          onChange={(e) =>
            patch({ incidente: { ...incidente, estado: e.target.value } })
          }
        >
          {Object.entries(incidentes).map(([k, t]) => (
            <option key={k} value={k}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label>
        Filtración de datos
        <select
          required
          value={c.filtracion ?? ""}
          onChange={(e) =>
            patch({
              filtracion: e.target.value,
              estado: grupo(e.target.value),
              personasAfectadas: { ...personas, total: null },
            })
          }
        >
          <option disabled value="">
            Selecciona el estado
          </option>
          {Object.entries(filtraciones).map(([k, t]) => (
            <option key={k} value={k}>
              {t}
            </option>
          ))}
        </select>
      </label>
      {c.filtracion === "documentada" && (
        <label>
          Total verificado de personas afectadas en Ecuador
          <input
            type="number"
            min="1"
            step="1"
            max="9007199254740991"
            placeholder="Deja vacío si solo hay cifras de cuentas o registros"
            value={personas.total ?? ""}
            onChange={(e) =>
              patch({
                personasAfectadas: {
                  ...personas,
                  total: e.target.value === "" ? null : e.target.valueAsNumber,
                },
              })
            }
          />
        </label>
      )}
      <label>
        Personas afectadas y contexto de las cifras
        <textarea
          required
          maxLength={350}
          value={personas.nota}
          rows={3}
          onChange={(e) =>
            patch({ personasAfectadas: { ...personas, nota: e.target.value } })
          }
        />
      </label>
      <label>
        Gravedad potencial
        <select
          required
          value={c.riesgo}
          onChange={(e) => patch({ riesgo: e.target.value })}
        >
          <option value="">Selecciona el nivel</option>
          {Object.entries(gravedad).map(([k, t]) => (
            <option key={k} value={k}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label>
        Motivo de la gravedad potencial
        <textarea
          required
          maxLength={600}
          value={c.motivoGravedad ?? ""}
          onChange={(e) => patch({ motivoGravedad: e.target.value })}
        />
      </label>
      <label>
        Tipos de datos separados por comas
        <input
          required
          value={c.datos.join(",")}
          onChange={(e) => patch({ datos: e.target.value.split(",") })}
        />
      </label>
      {[
        ["detalle", "Categorías de datos en detalle"],
        ["resumen", "Qué se sabe"],
        ["alcance", "Límites de la evidencia y respuesta"],
        ["accion", "Recomendación"],
      ].map(([k, t]) => (
        <label key={k}>
          {t}
          <textarea
            required
            rows={3}
            value={c[k]}
            onChange={(e) => patch({ [k]: e.target.value })}
          />
        </label>
      ))}
      <h3>Fuentes</h3>
      {c.fuentes.map((f, i) => (
        <div key={i} className="panel form">
          {[
            ["medio", "Medio o entidad"],
            ["titulo", "Descripción"],
            ["url", "URL pública (https)"],
          ].map(([k, t]) => (
            <label key={k}>
              {t}
              <input
                type={k === "url" ? "url" : "text"}
                required
                value={f[k]}
                onChange={(e) => item("fuentes", i, { [k]: e.target.value })}
              />
            </label>
          ))}
          {c.fuentes.length > 1 && (
            <button
              type="button"
              onClick={() =>
                patch({
                  fuentes: c.fuentes.filter((_, j) => i !== j),
                  analisis: analisis.map((b) => ({
                    ...b,
                    referencias: b.referencias.filter((url) => url !== f.url),
                  })),
                })
              }
            >
              Quitar fuente
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        className="btn"
        onClick={() => patch({ fuentes: [...c.fuentes, source] })}
      >
        Agregar fuente
      </button>
      <h3>Análisis y referencias</h3>
      {analisis.map((b, i) => (
        <div key={i} className="panel form">
          <label>
            Título del apartado
            <input
              required
              maxLength={130}
              value={b.titulo}
              onChange={(e) => item("analisis", i, { titulo: e.target.value })}
            />
          </label>
          <label>
            Texto
            <textarea
              required
              maxLength={1200}
              rows={5}
              value={b.texto}
              onChange={(e) => item("analisis", i, { texto: e.target.value })}
            />
          </label>
          <fieldset className="referenceOptions">
            <legend>Elige al menos una fuente</legend>
            {c.fuentes.map((f, j) => (
              <label key={j}>
                <input
                  type="checkbox"
                  disabled={!f.url}
                  checked={b.referencias.includes(f.url)}
                  onChange={(e) =>
                    item("analisis", i, {
                      referencias: e.target.checked
                        ? [...b.referencias, f.url]
                        : b.referencias.filter((url) => url !== f.url),
                    })
                  }
                />
                {j + 1}. {f.medio} · {f.titulo}
              </label>
            ))}
          </fieldset>
          <button
            type="button"
            onClick={() =>
              patch({ analisis: analisis.filter((_, j) => j !== i) })
            }
          >
            Quitar apartado
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn"
        disabled={analisis.length >= 12}
        onClick={() =>
          patch({
            analisis: [...analisis, { titulo: "", texto: "", referencias: [] }],
          })
        }
      >
        Agregar apartado
      </button>
      <h3>Cronología</h3>
      {c.cronologia.map((f, i) => (
        <div key={i} className="panel form">
          <label>
            Fecha
            <input
              type="date"
              required
              value={f.fecha}
              onChange={(e) => item("cronologia", i, { fecha: e.target.value })}
            />
          </label>
          <fieldset>
            <legend>Seguimiento con respaldo de la fuente</legend>
            {Object.entries(roles).map(([key, label]) => (
              <label key={key}>
                <input
                  type="checkbox"
                  checked={f.roles?.includes(key) ?? false}
                  onChange={(event) =>
                    item("cronologia", i, {
                      roles: event.target.checked
                        ? [...(f.roles ?? []), key]
                        : f.roles.filter((k) => k !== key),
                    })
                  }
                />
                {label}
              </label>
            ))}
          </fieldset>
          <label>
            Hecho
            <textarea
              required
              value={f.hecho}
              onChange={(e) => item("cronologia", i, { hecho: e.target.value })}
            />
          </label>
          <label>
            Fuente
            <select
              required
              value={c.fuentes.some((s) => s.url === f.url) ? f.url : ""}
              onChange={(e) => item("cronologia", i, { url: e.target.value })}
            >
              <option value="">Seleccionar</option>
              {c.fuentes.map((x, j) => (
                <option key={j} value={x.url}>
                  {x.titulo}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() =>
              patch({ cronologia: c.cronologia.filter((_, j) => i !== j) })
            }
          >
            Quitar evento
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn"
        onClick={() =>
          patch({
            cronologia: [
              ...c.cronologia,
              { fecha: c.fecha, hecho: "", url: c.fuentes[0].url },
            ],
          })
        }
      >
        Agregar evento
      </button>
      <label>
        Visibilidad
        <select
          value={edit.visible ? "publica" : "borrador"}
          onChange={(e) =>
            open({ ...edit, visible: e.target.value === "publica" })
          }
        >
          <option value="borrador">Borrador privado</option>
          <option value="publica">Pública</option>
        </select>
      </label>
      <p>
        Verifica fuentes, versiones y fechas. No publiques datos personales ni
        enlaces a material filtrado. Revisa los enlaces de la cronología si
        cambiaste una fuente.
      </p>
      {error && <p role="alert">{error}</p>}
      <div className="actions">
        <button className="btn primary" disabled={busy}>
          {edit.visible ? "Guardar y publicar" : "Guardar borrador"}
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => {
            open(null);
            warn("");
          }}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
