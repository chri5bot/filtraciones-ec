import { meta } from "../../lib/seo.mjs";
import { casos } from "../../lib/store.mjs";
import { External } from "../../components/ui";
import { spdp } from "../../lib/shared.mjs";
import Form from "./Form";
export const metadata = meta(
  "Reportar un caso o proponer una corrección",
  "Envía un enlace a una fuente pública para que el equipo revise un posible incidente en Ecuador.",
  "/reportar",
);
export const revalidate = 86400;
export default async function Page() {
  const list = (await casos()).map(({ id, nombre, fecha }) => ({
    id,
    nombre,
    fecha,
  }));
  return (
    <article className="wrap narrow block">
      <div className="kicker">Participación ciudadana</div>
      <h1>Reportar un caso</h1>
      <p className="lead">
        Comparte una noticia o un comunicado público. Tu aporte quedará en una
        bandeja privada para revisión antes de cualquier publicación.
      </p>
      <Form rows={list} />
      <section className="block">
        <h2>¿Quieres presentar una denuncia formal?</h2>
        <p>
          Este registro es independiente. Para iniciar un trámite, consulta a la
          autoridad competente.
        </p>
        <External href={spdp}>Canales de denuncia de la SPDP</External>
      </section>
    </article>
  );
}
