import { useState, useEffect } from "react";
import {
  Search,
  Bookmark,
  BookmarkCheck,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { clean, fecha } from "../../lib/shared.mjs";
import { Entity } from "./ui";
import Explore from "./Explore";
export default function Directory({ groups, counts, tipo }) {
  const [sort, setSort] = useState("fecha");
  const [asc, setAsc] = useState(false);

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
  const saved = groups.filter((g) => fav.includes(g.nombre)).length;
  const placeholder =
    tipo === "empresas"
      ? "Buscar empresa o sector"
      : "Buscar institución o sector";
  const shown = groups
    .filter(
      (g) =>
        (!only || fav.includes(g.nombre)) &&
        clean(g.nombre + " " + g.sector).includes(clean(q)),
    )
    .sort((a, b) => {
      const cmp =
        sort === "total"
          ? a.total - b.total
          : a[sort].localeCompare(b[sort], "es");
      return (asc ? cmp : -cmp) || a.nombre.localeCompare(b.nombre, "es");
    });
  return (
    <section className="registry orgList" aria-label={"Directorio de " + tipo}>
      <div className="toolbar">
        <Explore active={tipo} counts={counts} />
        <div className="tools">
          <label className="search">
            <Search size={19} />
            <input
              type="search"
              placeholder={placeholder}
              aria-label={placeholder}
              value={q}
              onChange={(e) => change(e.target.value)}
            />
          </label>
          <button
            className="filterButton"
            aria-pressed={only}
            onClick={() => toggle(!only)}
          >
            <Bookmark size={16} /> Guardadas ({saved})
          </button>
        </div>
      </div>
      {error && (
        <p role="alert">
          Tu navegador no permite guardar los cambios al cerrar la página.
        </p>
      )}
      <div className="grid head">
        {Object.entries({
          nombre: "Nombre",
          total: "Casos",
          fecha: "Último aviso",
        }).map(([key, label]) => {
          const Icon = sort !== key ? ArrowUpDown : asc ? ArrowUp : ArrowDown;
          return (
            <button
              key={key}
              onClick={() => {
                setSort(key);
                setAsc(key === sort ? !asc : key === "nombre");
              }}
            >
              {label} <Icon size={14} />
            </button>
          );
        })}
      </div>
      {shown.map((g) => (
        <div key={g.url} className="orgRow">
          <a className="grid item" href={g.url}>
            <div className="who">
              <Entity nombre={g.nombre} />
              <div>
                <strong>{g.nombre}</strong>
                <small>{g.sector}</small>
              </div>
            </div>
            <span>
              {g.total}
              <span className="orgUnit">
                {g.total === 1 ? " caso" : " casos"}
              </span>
            </span>
            <time dateTime={g.fecha}>{fecha(g.fecha)}</time>
          </a>
          <button
            className="icon"
            aria-pressed={fav.includes(g.nombre)}
            aria-label={"Guardar " + g.nombre}
            onClick={() => save(g.nombre)}
          >
            {fav.includes(g.nombre) ? (
              <BookmarkCheck size={19} />
            ) : (
              <Bookmark size={19} />
            )}
          </button>
        </div>
      ))}
      {!shown.length && (
        <div className="empty">
          <h2>
            {only && !saved
              ? "Aún no has guardado " + tipo
              : "No hay coincidencias"}
          </h2>
          <button
            className="btn"
            onClick={() => {
              change("");
              toggle(false);
            }}
          >
            Ver todas las {tipo}
          </button>
        </div>
      )}
    </section>
  );
}
