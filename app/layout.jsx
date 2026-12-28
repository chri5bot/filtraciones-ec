import "./style.css";
import localFont from "next/font/local";
import Link from "next/link";
import Header from "../components/Header";
import { site, descripcion, marca } from "../lib/shared.mjs";
import { Brand } from "../components/ui";
const sans = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  display: "swap",
  weight: "100 900",
});
export const metadata = {
  metadataBase: new URL(site),
  title: { template: "%s | " + marca, default: marca },
  description: descripcion,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};
export default function Layout({ children }) {
  return (
    <html lang="es-EC" className={sans.className}>
      <body>
        <a href="#principal" className="skip">
          Saltar al contenido
        </a>
        <Header />
        <main id="principal">{children}</main>
        <footer>
          <div className="wrap">
            <div className="foot">
              <div>
                <Brand />
                <p>Registro ciudadano independiente de Ecuador.</p>
              </div>
              <nav aria-label="Pie de página">
                <Link href="/metodologia">Metodología</Link>
                <Link href="/privacidad">Privacidad</Link>
                <Link href="/datos">API y datos</Link>
                <a href="/feed.xml">RSS</a>
                <Link href="/reportar">Aportar una fuente</Link>
              </nav>
            </div>
            <div className="credits">
              Proyecto independiente inspirado en{" "}
              <a href="https://brechas.es/">brechas.es</a> de midudev y{" "}
              <a href="https://brechasmexico.com/">Brechas México</a>. No
              representa a una autoridad pública.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
