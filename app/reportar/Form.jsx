"use client";
import { useEffect, useState } from "react";
import { ArrowRight, CircleCheck, Link2 } from "lucide-react";
import Link from "next/link";
export default function Form({ rows }) {
  const [id, set] = useState(""),
    [ok, done] = useState(false),
    [error, warn] = useState(""),
    [busy, load] = useState(false);
  useEffect(() => {
    const v = new URLSearchParams(location.search).get("caso");
    if (rows.some((x) => x.id === v)) set(v);
  }, [rows]);
  async function submit(e) {
    e.preventDefault();
    warn("");
    load(true);
    const url = new FormData(e.currentTarget).get("url").trim();
    try {
      const r = await fetch("/api/reportes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caso: id, url }),
      });
      let body = await r.json();
      if (!r.ok) warn(body.error);
      else done(true);
    } catch {
      warn("No se pudo enviar. Revisa tu conexión e inténtalo otra vez.");
    } finally {
      load(false);
    }
  }
  return ok ? (
    <div className="tip block" role="status">
      <CircleCheck />
      <h2>Fuente recibida</h2>
      <p>
        Gracias. Los enlaces repetidos se agrupan y solo se publica información
        revisada.
      </p>
      <Link className="btn" href="/">
        Volver al registro
      </Link>
    </div>
  ) : (
    <form className="panel block form" onSubmit={submit}>
      <label>
        ¿A qué caso corresponde?
        <select value={id} onChange={(e) => set(e.target.value)}>
          <option value="">Nuevo caso</option>
          {rows.map((c) => (
            <option key={c.id} value={c.id}>
              Corregir o ampliar · {c.nombre} ·{" "}
              {c.fecha.split("-").reverse().join("/")}
            </option>
          ))}
        </select>
      </label>
      <label>
        Enlace público a la fuente
        <input
          type="url"
          name="url"
          placeholder="https://www.primicias.ec/…"
          required
          maxLength={1200}
          autoComplete="off"
          aria-describedby="ayuda"
        />
      </label>
      <p id="ayuda">
        Usa el enlace directo, sin parámetros de seguimiento. No compartas
        cédulas, datos personales, muestras filtradas ni enlaces privados.
      </p>
      <details>
        <summary>Fuentes admitidas</summary>
        <p>
          Entidades gob.ec y edu.ec, Primicias, Ecuavisa, El Universo, El
          Comercio, La Hora, Expreso, Teleamazonas, Vistazo, Extra, El Mercurio,
          Plan V, ESET, Registro Oficial, Radio Pichincha, Radio Centro,
          Enfoque, El Telégrafo, GK, Nestlé y la Universidad de Viena.
        </p>
      </details>
      {error && (
        <div className="notice" role="alert">
          {error}
        </div>
      )}
      <button className="btn primary" disabled={busy}>
        {busy ? "Enviando…" : "Enviar a revisión"} <ArrowRight size={17} />
      </button>
      <Link href="/privacidad" className="more">
        Cómo tratamos tus datos
      </Link>
    </form>
  );
}
