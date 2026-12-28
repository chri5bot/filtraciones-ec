import Link from "next/link";
import {
  ShieldCheck,
  Info,
  HeartPulse,
  Coffee,
  Video,
  PhoneCall,
  ShoppingBasket,
  GraduationCap,
  ShieldQuestion,
  Vote,
  RadioTower,
  MessageCircle,
  Plane,
  Briefcase,
  Hospital,
  Landmark,
  IdCard,
  CarFront,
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
import { incidentes, filtraciones, personas, upper } from "../lib/shared.mjs";
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Filtraciones EC, inicio">
      <svg width="32" height="36" viewBox="0 0 40 44" aria-hidden="true">
        <path fill="currentColor" d="M20 1 38 8v12Q38 35 20 43 2 35 2 20V8Z" />
        <path fill="white" d="M10 12h21l-3 5H10zm0 8h15l-3 5H10zm0 8h9l-3 5z" />
      </svg>
      Filtraciones<span>EC</span>
    </Link>
  );
}
export function Flag() {
  return <span className="flag" aria-hidden="true" />;
}
export function Entity({ id }) {
  const key = id.replace(/-\d{4}$/, "");
  const icons = {
    cooperativas: Landmark,
    "registro-civil-diciembre": IdCard,
    "registro-civil-guayaquil": IdCard,
    "nestle-ecuador": Coffee,
    "iess-prestadores": HeartPulse,
    "ecu-911-octubre": PhoneCall,
    "ecu-911-funerarias": PhoneCall,
    "ciencias-forenses-santa-elena": Briefcase,
    "cne-padron": Vote,
    "banco-de-machala": Landmark,
    "cacpe-pastaza": Landmark,
    "mercado-mayorista-ambato": ShoppingBasket,
    "universidad-agraria": GraduationCap,
    "segura-ep": Video,
    whatsapp: MessageCircle,
    "hospital-guasmo-sur": Hospital,
    "ministerio-salud": HeartPulse,
    "ministerio-salud-covid": HeartPulse,
    cnt: RadioTower,
    "proveedor-pichincha-miles": Plane,
    databook: Database,
    "registro-civil": IdCard,
    ant: CarFront,
    "lista-colaborativa": Table2,
    novaestrat: Database,
  };
  const RenderIcon = Object.hasOwn(icons, key) ? icons[key] : Building2;
  return (
    <span aria-hidden="true" className={"entity e-" + key}>
      {key === "facebook" ? <b>f</b> : <RenderIcon size={21} />}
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
    </dl>
  );
}
export function Risk({ c }) {
  return c.riesgo ? (
    <span className={"risk " + c.riesgo.replace(" ", "-")}>
      <i />
      {upper(c.riesgo)}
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
      <Link href={href}>{section}</Link>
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
    <Link href={href} className="more">
      {children}
      <ArrowRight size={17} />
    </Link>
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
      <Link className="btn" href="/guias">
        Ver recomendaciones <ArrowRight size={17} />
      </Link>
    </div>
  );
}
