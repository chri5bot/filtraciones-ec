import Link from "next/link";
export default function Missing() {
  return (
    <div className="wrap empty">
      <h1>Página no encontrada</h1>
      <p>Es posible que el enlace haya cambiado.</p>
      <Link href="/" className="btn primary">
        Ir al registro
      </Link>
    </div>
  );
}
