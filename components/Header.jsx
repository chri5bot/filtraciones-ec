"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Plus } from "lucide-react";
import { Brand } from "./ui";
const nav = [
  ["/", "Registro"],
  ["/instituciones", "Instituciones"],
  ["/estadisticas", "Estadísticas"],
  ["/guias", "Qué hacer"],
  ["/metodologia", "Proyecto"],
];
export default function Header() {
  const [open, set] = useState(false),
    path = usePathname();
  useEffect(() => {
    set(false);
  }, [path]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div className="wrap bar">
        <Brand />
        <nav aria-label="Principal" id="menu" className={open ? "show" : ""}>
          {nav.map(([href, name]) => (
            <Link
              key={name}
              onClick={() => set(false)}
              aria-current={
                (
                  href === "/"
                    ? path === "/" || path.startsWith("/casos/")
                    : path.startsWith(href)
                )
                  ? "page"
                  : undefined
              }
              href={href}
            >
              {name}
            </Link>
          ))}
        </nav>
        <Link href="/reportar" className="btn primary">
          <Plus size={18} strokeWidth={2.3} />
          Reportar<span> caso</span>
        </Link>
        <button
          type="button"
          aria-controls="menu"
          className="hamb icon"
          aria-expanded={open}
          aria-label="Menú"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
