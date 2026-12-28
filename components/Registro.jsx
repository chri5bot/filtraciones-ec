"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { filtrar, fecha, csv } from "../lib/shared.mjs";
import {
  Search,
  ArrowUpDown,
  ChevronRight,
  Download,
  SlidersHorizontal,
  ChevronDown,
  CalendarDays,
  Shield,
  SearchX,
  X,
  Bookmark,
  BookmarkCheck,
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
export default function Registro({ rows }) {
  const [q, setQ] = useState(""),
    [filtracion, setStatus] = useState(""),
    [incidente, setIncidente] = useState(""),
    [riesgo, setR] = useState(""),
    [anio, setA] = useState(""),
    [orden, setOrder] = useState("reciente");
  const search = useRef(null);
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
        search.current.focus();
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
  function download() {
    const a = document.createElement("a");
    a.download = "filtraciones-ec.csv";
    a.href = URL.createObjectURL(
      new Blob([csv(list)], { type: "text/csv;charset=utf-8;" }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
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
  return (
    <section className="registry" id="registro" aria-label="Registro de casos">
      <div className="row heading">
        <h2>Registro de casos</h2>
        <button className="export" disabled={!list.length} onClick={download}>
          <Download size={16} />
          Descargar CSV
        </button>
      </div>
      <div className="filters">
        <label className="search">
          <Search size={20} />
          <input
            ref={search}
            type="search"
            aria-label="Buscar institución o dato"
            placeholder="Buscar por institución o tipo de dato…"
            maxLength={100}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {!q && <kbd>/</kbd>}
        </label>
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
          label="Nivel de riesgo"
          value={riesgo}
          set={setR}
          options={["Muy alto", "Alto", "Medio", "Bajo", "Sin evaluar"].map(
            (v) => [v === "Sin evaluar" ? "pendiente" : v.toLowerCase(), v],
          )}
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
      <div className="sr" role="status">
        {list.length === 1 ? "1 resultado" : list.length + " resultados"}
      </div>
      {list.length ? (
        <div className="table">
          <div className="grid head">
            <span>Institución o caso</span>
            <span>Fecha del aviso</span>
            <span>Datos mencionados</span>
            <span>Incidente</span>
            <span>Filtración de datos</span>
            <span>Riesgo</span>
            <span />
          </div>
          {list.map((c) => (
            <Link
              href={"/casos/" + c.id}
              className="grid item"
              key={c.id}
              prefetch={false}
            >
              <div className="who">
                <Entity id={c.id} />
                <div>
                  <strong>{c.nombre}</strong>
                  <small>{names.get(c.nombre) > 1 ? c.titulo : c.sector}</small>
                </div>
              </div>
              <time dateTime={c.fecha}>{fecha(c.fecha)}</time>
              <div className="chips">
                {c.datos.slice(0, 2).map((s) => (
                  <span key={s}>{s}</span>
                ))}
                {c.datos.length > 2 && (
                  <span title={c.datos.slice(2).join(", ")}>
                    +{c.datos.length - 2}
                  </span>
                )}
              </div>
              <div className="fact eventFact">
                <span>{c.incidente.tipo}</span>
                <Status c={c} tipo="incidente" />
              </div>
              <div className="fact leakFact">
                <span>Filtración de datos</span>
                <Status c={c} />
              </div>
              <Risk c={c} />
              <ChevronRight className="go" size={18} />
            </Link>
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
          Abre la ficha para ver el alcance y las fuentes. La fecha corresponde
          al aviso o la publicación citada.{" "}
          <Link href="/metodologia">Ver criterios</Link>
        </span>
      </div>
    </section>
  );
}
