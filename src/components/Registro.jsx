import { useEffect, useState, useRef } from "react";
import { filtrar, fecha, csv, gravedad } from "../../lib/shared.mjs";
import {
  Search,
  ArrowRight,
  ShieldCheck,
  ChartColumn,
  ArrowUpDown,
  ArrowDown,
  ArrowUp,
  Download,
  SlidersHorizontal,
  ChevronDown,
  CalendarDays,
  Shield,
  SearchX,
  X,
  Info,
} from "lucide-react";
import { Entity, Status, Risk } from "./ui";
function Select({ label, value, set, options, icon: Icon }) {
  return (
    <label className={"select" + (value ? " active" : "")}>
      <Icon size={16} />
      {options.find((o) => o[0] === value)?.[1] || label}
      <ChevronDown size={15} />
      <select
        aria-label={label}
        value={value}
        onChange={(e) => set(e.target.value)}
      >
        <option value="">{label}</option>
        {options.map(([k, n]) => (
          <option value={k} key={k}>
            {n}
          </option>
        ))}
      </select>
    </label>
  );
}
export default function Registro({ rows, entities, guides, children }) {
  const [expanded, toggle] = useState(false);
  const [q, setQ] = useState(""),
    [filtracion, setStatus] = useState(""),
    [incidente, setIncidente] = useState(""),
    [riesgo, setR] = useState(""),
    [anio, setA] = useState(""),
    [orden, setOrder] = useState("reciente");
  const search = useRef(null);
  const registry = useRef(null);
  function focusSearch() {
    search.current.focus({ preventScroll: true });
    search.current.scrollIntoView({ block: "center" });
  }
  function showResults() {
    if (registry.current?.getBoundingClientRect().top < 0)
      registry.current.scrollIntoView();
  }
  useEffect(() => {
    function shortcut(e) {
      if (
        e.key === "/" &&
        !["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName) &&
        !e.ctrlKey &&
        !e.altKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        focusSearch();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  function clear() {
    setQ("");
    setStatus("");
    setIncidente("");
    setR("");
    setA("");
    setOrder("reciente");
  }
  const base = filtrar(rows, { q, riesgo, anio, orden, incidente }),
    list = base.filter((c) => !filtracion || filtracion === c.filtracion);
  useEffect(() => {
    if (!q.trim()) return;
    const timer = setTimeout(
      () => window.gtag?.("event", "registry_search"),
      900,
    );
    return () => clearTimeout(timer);
  }, [q]);
  function download() {
    window.gtag?.("event", "download_csv");
    const a = document.createElement("a");
    a.download = "filtraciones-ec.csv";
    a.href = URL.createObjectURL(
      new Blob([csv(list)], { type: "text/csv;charset=utf-8;" }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  const activeCount = [anio, incidente, riesgo, filtracion].filter(
    Boolean,
  ).length;
  const yr = [...new Set(rows.map((c) => c.fecha.slice(0, 4)))]
    .sort()
    .reverse();
  const names = rows.reduce(
    (map, c) => map.set(c.nombre, (map.get(c.nombre) || 0) + 1),
    new Map(),
  );
  const tabs = [
    ["", "Todas"],
    ["documentada", "Documentadas"],
    ["en_investigacion", "En investigación"],
    ["sin_confirmar", "Sin confirmar"],
    ["descartada_por_entidad", "Aclaraciones"],
  ].map(([key, name]) => [
    key,
    name,
    base.filter((c) => !key || key === c.filtracion).length,
  ]);
  const searching = Boolean(q.trim());
  return (
    <>
      <section className="lookup">
        <p className="lookupLabel">Registro de filtraciones en Ecuador</p>
        <h1>¿Tus datos podrían estar expuestos?</h1>
        <p>
          Consulta los avisos públicos de las empresas e instituciones que
          utilizas.
        </p>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            search.current.blur();
            registry.current.focus({ preventScroll: true });
            registry.current.scrollIntoView();
          }}
        >
          <Search size={22} aria-hidden="true" />
          <input
            ref={search}
            type="search"
            aria-label="Buscar institución, servicio o tipo de dato"
            placeholder="Busca una entidad o servicio…"
            maxLength={100}
            autoComplete="off"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="submit" aria-label="Ver resultados">
            <ArrowRight size={21} />
          </button>
        </form>
        {searching ? (
          <div className="lookupLinks">
            <span>
              {list.length === 1 ? "1 resultado" : list.length + " resultados"}
            </span>
            <button
              onClick={() => {
                clear();
                focusSearch();
              }}
            >
              Limpiar búsqueda <X size={16} />
            </button>
          </div>
        ) : (
          <div className="lookupLinks">
            <a href="/orientacion">
              <ShieldCheck size={18} /> ¿Podría afectarme?
            </a>
            <a href="/estadisticas">
              <ChartColumn size={17} /> Ver estadísticas
            </a>
          </div>
        )}
      </section>
      <div hidden={searching}>{children}</div>
      <section
        tabIndex={-1}
        ref={registry}
        className="registry"
        id="registro"
        aria-label="Registro de casos"
      >
        <div className="toolbar">
          <nav aria-label="Explorar">
            <a href="#registro" aria-current="true">
              Casos <span>{rows.length}</span>
            </a>
            <a href="/instituciones">
              Entidades <span>{entities}</span>
            </a>
            <a href="/guias">
              Guías <span>{guides}</span>
            </a>
          </nav>
          <div className="tools">
            <button className="filterButton" onClick={focusSearch}>
              <Search size={17} /> Buscar
            </button>
            <button
              className="filterButton"
              aria-expanded={expanded}
              aria-controls="caseFilters"
              onClick={() => {
                toggle(!expanded);
                requestAnimationFrame(showResults);
              }}
            >
              <SlidersHorizontal size={17} />
              Filtros{activeCount > 0 && " (" + activeCount + ")"}
            </button>
          </div>
        </div>
        <div id="caseFilters" hidden={!expanded}>
          <div className="filters">
            <Select
              label="Todos los años"
              value={anio}
              set={setA}
              options={yr.map((y) => [y, y])}
              icon={CalendarDays}
            />
            <Select
              label="Incidente"
              value={incidente}
              set={setIncidente}
              icon={Shield}
              options={[
                ["confirmado", "Confirmado"],
                ["sin_confirmar", "Sin confirmar"],
                ["descartado_por_entidad", "Descartado"],
              ]}
            />
            <Select
              label="Gravedad potencial"
              value={riesgo}
              set={setR}
              options={Object.entries(gravedad)}
              icon={SlidersHorizontal}
            />
          </div>
          <div className="facetTitle">Filtración de datos</div>
          <div
            className="row tabs"
            role="group"
            aria-label="Filtrar por estado de la filtración de datos"
          >
            {tabs.map(([k, n, count]) => (
              <button
                key={k}
                aria-pressed={filtracion === k}
                onClick={() => setStatus(k)}
              >
                {n} <span>{count}</span>
              </button>
            ))}
            <label className="order">
              <ArrowUpDown size={15} />
              {orden === "nombre"
                ? "Nombre A–Z"
                : orden === "reciente"
                  ? "Más recientes"
                  : "Más antiguos"}
              <select
                aria-label="Orden"
                value={orden}
                onChange={(e) => setOrder(e.target.value)}
              >
                <option value="reciente">Más recientes</option>
                <option value="anterior">Más antiguos</option>
                <option value="nombre">Nombre A–Z</option>
              </select>
            </label>
          </div>
          <div className="filterActions">
            <button onClick={clear}>Limpiar selección</button>
            <button
              className="export"
              disabled={!list.length}
              onClick={download}
            >
              <Download size={16} />
              Descargar CSV
            </button>
          </div>
        </div>
        <div className="sr" role="status">
          {list.length === 1 ? "1 resultado" : list.length + " resultados"}
        </div>
        {list.length ? (
          <div className="caseList">
            <div className="grid head">
              <button
                onClick={() =>
                  setOrder(orden === "reciente" ? "anterior" : "reciente")
                }
              >
                Fecha{" "}
                {orden === "anterior" ? (
                  <ArrowUp size={15} />
                ) : (
                  <ArrowDown size={15} />
                )}
              </button>
              <button
                onClick={() =>
                  setOrder(orden === "nombre" ? "reciente" : "nombre")
                }
              >
                Entidad{" "}
                {orden === "nombre" ? (
                  <ArrowUp size={15} />
                ) : (
                  <ArrowUpDown size={13} />
                )}
              </button>
              <span>Datos mencionados</span>
              <span>Gravedad potencial</span>
            </div>
            {list.map((c) => (
              <a href={"/casos/" + c.id} className="grid item" key={c.id}>
                <time dateTime={c.fecha}>{fecha(c.fecha)}</time>
                <div className="who">
                  <Entity id={c.id} />
                  <div>
                    <strong>{c.nombre}</strong>
                    <span className="flagUpdate" data-update={c.id}>
                      {c.distintivo}
                    </span>
                    <small>
                      {names.get(c.nombre) > 1 ? c.titulo : c.sector}
                    </small>
                  </div>
                </div>
                <div className="details">
                  <span>{c.datos.join(", ")}</span>
                  <div>
                    <span>{c.incidente.tipo} </span>
                    <Status c={c} tipo="incidente" /> · Filtración{" "}
                    <Status c={c} />
                  </div>
                </div>
                <Risk c={c} />
              </a>
            ))}
          </div>
        ) : (
          <div className="empty">
            <SearchX size={32} />
            <h3>No encontramos coincidencias</h3>
            <p>Prueba con otro nombre o cambia los filtros.</p>
            <button className="btn" onClick={clear}>
              Limpiar filtros
            </button>
          </div>
        )}
        <div className="under">
          <Info size={16} />
          <span>
            Un incidente confirmado puede afectar un servicio sin exponer datos.
            Abre la ficha para ver el alcance y las fuentes. La fecha
            corresponde al aviso o la publicación citada.{" "}
            <a href="/metodologia">Ver criterios</a>
          </span>
        </div>
      </section>
    </>
  );
}
