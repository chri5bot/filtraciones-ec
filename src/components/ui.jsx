import {
  ShieldCheck,
  Info,
  Video,
  ShoppingBasket,
  GraduationCap,
  ShieldQuestion,
  RadioTower,
  Plane,
  Briefcase,
  Hospital,
  Landmark,
  Table2,
  Building2,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  UsersRound,
  BadgeCheck,
  ShieldAlert,
  Clock3,
  Database,
} from "lucide-react";
import {
  incidentes,
  filtraciones,
  personas,
  gravedad,
} from "../../lib/shared.mjs";
const logos = {
  "mercado-mayorista-ambato": "mercado-mayorista-ambato.png",
  "banco-de-machala": "banco-de-machala.png",
  "universidad-agraria": "universidad-agraria.ico",
  "ciencias-forenses-santa-elena": "ciencias-forenses-santa-elena.png",
  "segura-ep": "segura-ep.png",
  cnt: "cnt.ico",
  "cacpe-pastaza": "cacpe-pastaza.png",

  "registro-civil": "registro.png",
  "registro-civil-diciembre": "registro.png",
  "registro-civil-guayaquil": "registro.png",
  "nestle-ecuador": "nestle.png",
  "iess-prestadores": "iess.ico",
  "ecu-911-octubre": "ecu911.png",
  "ecu-911-funerarias": "ecu911.png",
  "cne-padron": "cne.ico",
  "ministerio-salud": "salud.png",
  "ministerio-salud-covid": "salud.png",
  ant: "ant.png",
  facebook: "facebook.png",
  whatsapp: "whatsapp.webp",
};
export function Entity({ id }) {
  const key = id.replace(/-\d{4}$/, "");
  if (Object.hasOwn(logos, key))
    return (
      <img
        className="orgLogo"
        src={"/logos/" + logos[key]}
        width="24"
        height="24"
        alt=""
      />
    );
  const icons = {
    cooperativas: Landmark,
    "ciencias-forenses-santa-elena": Briefcase,
    "banco-de-machala": Landmark,
    "cacpe-pastaza": Landmark,
    "mercado-mayorista-ambato": ShoppingBasket,
    "universidad-agraria": GraduationCap,
    "segura-ep": Video,
    "hospital-guasmo-sur": Hospital,
    cnt: RadioTower,
    "proveedor-pichincha-miles": Plane,
    databook: Database,
    "lista-colaborativa": Table2,
    novaestrat: Database,
  };
  const RenderIcon = Object.hasOwn(icons, key) ? icons[key] : Building2;
  return (
    <span aria-hidden="true" className={"entity e-" + key}>
      <RenderIcon size={21} />
    </span>
  );
}
export function Status({ c, tipo = "filtracion" }) {
  const evento = tipo === "incidente";
  const key = evento ? c.incidente.estado : c.filtracion;
  const title = evento ? incidentes[key] : filtraciones[key];
  const positive = key === "confirmado" || key === "documentada",
    denial = key.startsWith("descartad");
  const Icon = positive
    ? BadgeCheck
    : denial
      ? Info
      : key === "en_investigacion"
        ? ShieldQuestion
        : Clock3;
  return (
    <span
      className={
        "status " +
        (positive
          ? "confirmed"
          : denial
            ? "clarified"
            : key === "en_investigacion"
              ? "investigating"
              : "pending")
      }
    >
      <Icon size={15} aria-hidden="true" />
      {title}
    </span>
  );
}
export function Summary({ c }) {
  return (
    <dl className="verification" aria-label="Estado del caso">
      <div>
        <dt>
          <ShieldAlert size={17} aria-hidden="true" />
          {c.incidente.tipo}
        </dt>
        <dd>
          <Status tipo="incidente" c={c} />
        </dd>
      </div>
      <div>
        <dt>
          <Database size={17} aria-hidden="true" />
          Filtración de datos
        </dt>
        <dd>
          <Status c={c} />
        </dd>
      </div>
      <div>
        <dt>
          <UsersRound size={17} aria-hidden="true" />
          Personas afectadas
        </dt>
        <dd>
          <strong>{personas(c)}</strong>
        </dd>
      </div>
      {c.motivoGravedad && (
        <div className="severity">
          <dt>
            <a href="/metodologia#gravedad">Gravedad potencial</a>
          </dt>
          <dd>
            <Risk c={c} />
          </dd>
          <dd className="reason">{c.motivoGravedad}</dd>
        </div>
      )}
    </dl>
  );
}
export function Risk({ c }) {
  return c.riesgo ? (
    <span className={"risk " + c.riesgo.replace(" ", "-")}>
      <span className="risk-label">Gravedad potencial</span>
      {gravedad[c.riesgo]}
    </span>
  ) : (
    <span className="none">Sin evaluar</span>
  );
}
export function Intro({ kicker, title, children }) {
  return (
    <section className="intro">
      <div className="wrap">
        <div className="kicker">{kicker}</div>
        <h1>{title}</h1>
        <div className="lead">{children}</div>
      </div>
    </section>
  );
}
export function Crumbs({ label, section = "Registro", href = "/" }) {
  return (
    <nav aria-label="Ruta" className="crumbs">
      <a href={href}>{section}</a>
      <ChevronRight size={15} />
      <span>{label}</span>
    </nav>
  );
}
export function External({ href, children }) {
  return (
    <a className="out" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={15} />
    </a>
  );
}
export function More({ href, children }) {
  return (
    <a href={href} className="more">
      {children}
      <ArrowRight size={17} />
    </a>
  );
}
export function Help() {
  return (
    <div className="help">
      <div>
        <ShieldCheck size={26} />
        <div>
          <h2>¿Qué hago si se filtraron mis datos?</h2>
          <p>
            Encuentra los pasos que puedes seguir según la información expuesta.
          </p>
        </div>
      </div>
      <a className="btn" href="/guias">
        Ver recomendaciones <ArrowRight size={17} />
      </a>
    </div>
  );
}
export function Flag() {
  return <span className="flag" aria-hidden="true" />;
}
