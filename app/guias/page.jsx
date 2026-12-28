import {
  CreditCard,
  IdCard,
  Mail,
  KeyRound,
  HeartPulse,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { Intro, External } from "../../components/ui";
import { guides } from "../../lib/guias.mjs";
import { meta } from "../../lib/seo.mjs";
import { spdp } from "../../lib/shared.mjs";
export const metadata = meta(
  "Qué hacer si se filtraron tus datos en Ecuador",
  "Guías para proteger tu cédula, teléfono, cuentas, claves y datos personales después de una filtración.",
  "/guias",
);
export default function Guides() {
  return (
    <>
      <Intro kicker="Guías de protección" title="¿Se filtraron tus datos?">
        Empieza por la información que pudo quedar expuesta. Aquí puedes
        consultar medidas de protección sin ingresar datos personales.
      </Intro>
      <div className="wrap block">
        <div className="cards">
          {guides.map((g, i) => {
            const Icon = [IdCard, Mail, CreditCard, KeyRound, HeartPulse][i];
            return (
              <Link key={g.id} className="panel card" href={"/guias/" + g.id}>
                <span className="entity">
                  <Icon />
                </span>
                <h2>{g.name}</h2>
                <p>{g.summary}</p>
                <span className="more">
                  Leer guía <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
        <div className="tip block">
          <h2>¿Necesitas presentar una denuncia?</h2>
          <p>
            La Superintendencia de Protección de Datos Personales (SPDP) publica
            los requisitos y canales habilitados en Ecuador.
          </p>
          <External href={spdp}>Consultar instrucciones de la SPDP</External>
        </div>
      </div>
    </>
  );
}
