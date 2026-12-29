import { useState, useEffect } from "react";
import { Search, Bookmark, BookmarkCheck, ChevronRight } from "lucide-react";
import {
  entidadSlug,
  clean,
  fecha,
  resumenEstados,
} from "../../lib/shared.mjs";
import { Entity, Status } from "./ui";
export default function Directory({ groups }) {
  const [fav, set] = useState([]),
    [only, toggle] = useState(false),
    [q, change] = useState(""),
    [error, warn] = useState(false);
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem("guardados"));
      if (Array.isArray(list)) set(list);
    } catch {
      warn(true);
    }
  }, []);
  function save(n) {
    let next = fav.includes(n) ? fav.filter((s) => s !== n) : [...fav, n];
    set(next);
    try {
      localStorage.setItem("guardados", JSON.stringify(next));
    } catch {
      warn(true);
    }
  }
  const shown = groups.filter(
    (g) =>
      (!only || fav.includes(g.nombre)) &&
      clean(g.nombre + " " + g.sector).includes(clean(q)),
  );
  return (
    <div className="wrap block">
      <div className="filters">
        <label className="search">
          <Search size={19} />
          <input
            type="search"
            placeholder="Buscar institución o sector"
            aria-label="Buscar institución o sector"
            value={q}
            onChange={(e) => change(e.target.value)}
          />
        </label>
        <button
          className={"btn " + (only ? "primary" : "")}
          aria-pressed={only}
          onClick={() => toggle(!only)}
        >
          <Bookmark size={16} />
          Guardadas ({fav.length})
        </button>
      </div>
      {error && (
        <p role="alert">
          Tu navegador no permite guardar los cambios al cerrar la página.
        </p>
      )}
      <div className="cards">
        {shown.map((g) => (
          <section key={g.nombre} className="panel">
            <div className="row">
              <Entity id={g.items[0].id} />
              <button
                type="button"
                className="icon"
                aria-pressed={fav.includes(g.nombre)}
                aria-label={"Guardar " + g.nombre}
                onClick={() => save(g.nombre)}
              >
                {fav.includes(g.nombre) ? (
                  <BookmarkCheck color="#1657ed" />
                ) : (
                  <Bookmark />
                )}
              </button>
            </div>
            <h2>
              <a href={"/instituciones/" + entidadSlug(g.nombre)}>
                {g.nombre} →
              </a>
            </h2>
            <p>{g.sector}</p>
            {g.items.map((c) => (
              <a
                className="row result"
                key={c.id}
                aria-label={
                  g.nombre +
                  " · " +
                  c.titulo +
                  " · " +
                  resumenEstados(c) +
                  " · " +
                  fecha(c.fecha)
                }
                href={"/casos/" + c.id}
              >
                <div className="miniRecord">
                  <div>
                    <time dateTime={c.fecha}>{fecha(c.fecha)}</time>
                    <ChevronRight size={16} />
                  </div>
                  <div>
                    {c.incidente.tipo}
                    <Status c={c} tipo="incidente" />
                  </div>
                  <div>
                    Filtración de datos
                    <Status c={c} />
                  </div>
                </div>
              </a>
            ))}
          </section>
        ))}
      </div>
      {!shown.length && (
        <div className="empty">
          <h2>
            {only && !fav.length
              ? "Aún no has guardado instituciones"
              : "No hay coincidencias"}
          </h2>
          <button
            className="btn"
            onClick={() => {
              change("");
              toggle(false);
            }}
          >
            Ver todas las instituciones
          </button>
        </div>
      )}
    </div>
  );
}
