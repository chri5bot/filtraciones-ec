import { useState } from "react";
import {
  ChartColumn,
  ChevronDown,
  Table2,
  RotateCcw,
  Files,
  ShieldCheck,
  FileCheck2,
  ShieldAlert,
  ArrowUpRight,
} from "lucide-react";
import { gravedad, filtraciones, fecha } from "../../lib/shared.mjs";

const states = [
  "documentada",
  "sin_confirmar",
  "en_investigacion",
  "descartada_por_entidad",
];
const months = "Ene Feb Mar Abr May Jun Jul Ago Sep Oct Nov Dic".split(" ");
const percent = (n, total) =>
  total
    ? ((100 * n) / total).toLocaleString("es-EC", {
        maximumFractionDigits: 1,
      }) + " %"
    : "—";
const documented = (c) => c.filtracion === "documentada";
const breakdown = (rows) =>
  states.map((key) => rows.filter((c) => c.filtracion === key).length);
const unique = (values) =>
  [...new Set(values)].sort((a, b) => a.localeCompare(b, "es"));

function FilterSelect(props) {
  return (
    <span className="insightSelect">
      <select {...props} />
      <ChevronDown size={16} aria-hidden="true" />
    </span>
  );
}

function Timeline({ rows, year, years, setYear }) {
  const [table, setTable] = useState(false);
  const labels = year
    ? months
    : Array.from(
        { length: Number(years[0]) - Number(years.at(-1)) + 1 },
        (_, i) => String(Number(years.at(-1)) + i),
      );
  const series = labels.map((label, i) => {
    const cases = rows.filter((c) =>
      year ? Number(c.fecha.slice(5, 7)) === i + 1 : c.fecha.startsWith(label),
    );
    return { label, total: cases.length, counts: breakdown(cases) };
  });
  const step = Math.ceil(Math.max(...series.map((s) => s.total)) / 4);
  const top =
    step *
    Math.min(4, Math.ceil(Math.max(...series.map((s) => s.total)) / step));
  return (
    <section className="insightBox timelineBox">
      <div className="insightTitle">
        <h2>Casos por {year ? "mes" : "año"}</h2>
        <div className="chartSwitch">
          {[
            [false, ChartColumn, "Gráfico"],
            [true, Table2, "Tabla"],
          ].map(([value, Icon, label]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              title={label}
              aria-pressed={table === value}
              onClick={() => setTable(value)}
            >
              <Icon size={17} />
            </button>
          ))}
        </div>
      </div>
      <p>
        {year
          ? "Distribución mensual de " + year + "."
          : "Selecciona un año para ver sus meses."}
      </p>
      {table ? (
        <div
          className="tableScroll"
          tabIndex={0}
          role="region"
          aria-label="Cifras por periodo"
        >
          <table>
            <thead>
              <tr>
                <th>{year ? "Mes" : "Año"}</th>
                {states.map((k) => (
                  <th key={k}>{filtraciones[k]}</th>
                ))}
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {series.map((s) => (
                <tr key={s.label}>
                  <th scope="row">{s.label}</th>
                  {s.counts.map((n, i) => (
                    <td key={i}>{n}</td>
                  ))}
                  <td>{s.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="periodPlot">
          {Array.from({ length: top / step + 1 }, (_, i) => (
            <div
              aria-hidden="true"
              className="axisLine"
              key={i}
              style={{ bottom: (100 * i * step) / top + "%" }}
            >
              <span>{i * step}</span>
            </div>
          ))}
          {series.map(({ label, total, counts }) => {
            const Tag = year || !total ? "div" : "button";
            const description =
              label +
              ", " +
              total +
              " en total. " +
              counts
                .map((n, i) => filtraciones[states[i]] + " " + n)
                .join(", ");
            return (
              <Tag
                key={label}
                className="periodColumn"
                title={description}
                aria-label={description}
                {...(Tag === "button"
                  ? { onClick: () => setYear(label) }
                  : { role: "img" })}
              >
                <span className="periodName">{label}</span>
                {counts.map((n, i) => (
                  <span
                    className="periodBar"
                    key={i}
                    style={{
                      height: (100 * n) / top + "%",
                      background: "var(--state" + i + ")",
                    }}
                  />
                ))}
                <b>{total}</b>
              </Tag>
            );
          })}
        </div>
      )}
    </section>
  );
}

function Distribution({ rows, status, setStatus }) {
  const counts = breakdown(rows);
  let angle = 0;
  const stops = counts.map((count, i) => {
    const start = angle;
    angle += (360 * count) / rows.length;
    return "var(--state" + i + ") " + start + "deg " + angle + "deg";
  });
  return (
    <section className="insightBox distribution">
      <h2>Estado de la filtración</h2>
      <div
        className="ring"
        aria-hidden="true"
        style={{ background: "conic-gradient(" + stops.join(",") + ")" }}
      >
        <div>
          <strong>{rows.length}</strong> {rows.length === 1 ? "caso" : "casos"}
        </div>
      </div>
      {states.map((key, i) => (
        <button
          key={key}
          className="stateRow"
          aria-pressed={status === key}
          onClick={() => setStatus(status === key ? "" : key)}
        >
          <i style={{ background: "var(--state" + i + ")" }} />
          {filtraciones[key]}
          <b>{counts[i]}</b>
          <span>{percent(counts[i], rows.length)}</span>
        </button>
      ))}
    </section>
  );
}

function Ranking({ title, groups, total, onSelect, selected, note }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="insightBox ranking">
      <h2>{title}</h2>
      <p>{note}</p>
      {groups.slice(0, expanded ? undefined : 5).map(([name, n]) => {
        const Tag = onSelect ? "button" : "div";
        return (
          <Tag
            key={name}
            className="rankRow"
            {...(onSelect
              ? {
                  onClick: () => onSelect(selected === name ? "" : name),
                  "aria-pressed": selected === name,
                }
              : {})}
          >
            <span>{name}</span>
            <b>{n}</b>
            <small>{percent(n, total)}</small>
            <span className="rankTrack">
              <i style={{ width: (100 * n) / total + "%" }} />
            </span>
          </Tag>
        );
      })}
      {groups.length > 5 && (
        <button
          className="moreRanks"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Ver menos" : "Ver todo (" + groups.length + ")"}
        </button>
      )}
    </section>
  );
}

function ranked(values) {
  return Object.entries(Object.groupBy(values, (v) => v))
    .map(([k, v]) => [k, v.length])
    .sort(([a, n], [b, m]) => m - n || a.localeCompare(b, "es"));
}

export default function Charts({ rows }) {
  const [year, setYear] = useState("");
  const [sector, setSector] = useState("");
  const [status, setStatus] = useState("");
  const [risk, setRisk] = useState("");
  const [data, setData] = useState("");
  const years = unique(rows.map((c) => c.fecha.slice(0, 4))).reverse();
  const sectors = unique(rows.map((c) => c.sector));
  const filtered = rows.filter(
    (c) =>
      (!year || c.fecha.startsWith(year)) &&
      (!sector || sector === c.sector) &&
      (!status || status === c.filtracion) &&
      (!risk || gravedad[c.riesgo] === risk) &&
      (!data || c.datos.includes(data)),
  );
  const n = filtered.length;
  const confirmed = filtered.filter((c) => c.confirmado);
  const docs = filtered.filter(documented).length;
  const high = filtered.filter((c) =>
    ["critico", "muy alto", "alto"].includes(c.riesgo),
  ).length;
  const active = year || sector || status || risk || data;
  const reset = () => {
    setYear("");
    setSector("");
    setStatus("");
    setRisk("");
    setData("");
  };
  return (
    <>
      <div className="insightFilters">
        <FilterSelect
          aria-label="Año"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          <option value="">Todos los años</option>
          {years.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </FilterSelect>
        <FilterSelect
          aria-label="Sector"
          value={sector}
          onChange={(e) => setSector(e.target.value)}
        >
          <option value="">Todos los sectores</option>
          {sectors.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </FilterSelect>
        <FilterSelect
          aria-label="Estado de la filtración"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Todos los estados</option>
          {states.map((k) => (
            <option key={k} value={k}>
              {filtraciones[k]}
            </option>
          ))}
        </FilterSelect>
        {risk && (
          <button onClick={() => setRisk("")}>
            Gravedad {risk.toLowerCase()} ×
          </button>
        )}
        {data && <button onClick={() => setData("")}>{data} ×</button>}
        <button disabled={!active} onClick={reset}>
          <RotateCcw size={15} /> Restablecer
        </button>
      </div>
      <div className="sr" role="status">
        {n} de {rows.length} casos
      </div>
      {!n ? (
        <div className="insightBox">
          <h2>Sin casos para esta selección</h2>
          <p>
            Prueba otro filtro o restablece la selección para ver todo el
            registro.
          </p>
        </div>
      ) : (
        <>
          <div className="insightMetrics">
            {[
              [
                Files,
                "Casos",
                n,
                active ? "de " + rows.length + " fichas" : "en el registro",
              ],
              [FileCheck2, "Filtraciones documentadas", docs, percent(docs, n)],
              [
                ShieldCheck,
                "Incidentes confirmados",
                confirmed.length,
                percent(confirmed.length, n),
              ],
              [ShieldAlert, "Gravedad alta o superior", high, percent(high, n)],
            ].map(([Icon, label, value, caption]) => (
              <div key={label}>
                <div>
                  <Icon size={17} />
                  {label}
                </div>
                <strong>{value}</strong> <span>{caption}</span>
              </div>
            ))}
          </div>
          <div className="insightGrid">
            <Timeline {...{ rows: filtered, year, years, setYear }} />
            <Distribution
              rows={filtered}
              status={status}
              setStatus={setStatus}
            />
          </div>
          {confirmed.length > 0 && (
            <p className="insightNote">
              En{" "}
              <strong>
                {confirmed.filter((c) => !documented(c)).length} de{" "}
                {confirmed.length}
              </strong>{" "}
              incidentes confirmados no se ha documentado una filtración.
            </p>
          )}
          <div className="insightRanks">
            <Ranking
              title="Sectores"
              groups={ranked(filtered.map((c) => c.sector))}
              total={n}
              note="Selecciona un sector para filtrar."
              onSelect={setSector}
              selected={sector}
            />
            <Ranking
              title="Gravedad potencial"
              groups={Object.entries(gravedad).map(([k, label]) => [
                label,
                filtered.filter((c) => c.riesgo === k).length,
              ])}
              total={n}
              note="Selecciona un nivel para filtrar."
              onSelect={setRisk}
              selected={risk}
            />
            <Ranking
              title={
                status === "documentada"
                  ? "Datos expuestos"
                  : "Datos mencionados"
              }
              groups={ranked(filtered.flatMap((c) => [...new Set(c.datos)]))}
              total={n}
              note="Una ficha puede incluir varios tipos. Selecciona uno para filtrar."
              onSelect={setData}
              selected={data}
            />
          </div>
          <details className="caseBreakdown">
            <summary>Ver fichas de la selección ({n})</summary>
            {filtered.map((c) => (
              <a key={c.id} href={"/casos/" + c.id}>
                <time dateTime={c.fecha}>{fecha(c.fecha)}</time>
                <span>
                  <b>{c.nombre}</b> · {c.titulo}
                </span>
                <span>{filtraciones[c.filtracion]}</span>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </details>
        </>
      )}
    </>
  );
}
