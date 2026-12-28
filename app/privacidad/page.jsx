import { meta } from "../../lib/seo.mjs";
import { More } from "../../components/ui";
export const metadata = meta(
  "Privacidad",
  "Cómo se tratan las búsquedas, preferencias locales, fuentes públicas y correcciones en Filtraciones EC.",
  "/privacidad",
);
export default function Privacy() {
  return (
    <article className="wrap narrow block article">
      <h1>Privacidad</h1>
      <section>
        <h2>Consultas y guardados</h2>
        <p>
          El buscador de la portada filtra el registro en tu navegador. No
          intenta identificar a personas afectadas. Las instituciones que
          guardes quedan en el almacenamiento local de este navegador. Puedes
          desmarcarlas o borrar los datos del sitio.
        </p>
      </section>
      <section>
        <h2>Aportes ciudadanos</h2>
        <p>
          Solo pedimos un enlace a una publicación y, para correcciones, el caso
          al que se refiere. No incluyas datos personales. Guardamos el enlace,
          el tipo de aporte, el estado de revisión y la fecha en Neon. La
          bandeja es privada. Eliminamos las propuestas tras 90 días y
          mantenemos los enlaces usados como fuentes de fichas publicadas.
        </p>
      </section>
      <section>
        <h2>Datos técnicos</h2>
        <p>
          El sitio está alojado en Vercel. El proveedor puede procesar la IP y
          la ruta visitada en los registros técnicos. Para limitar envíos
          abusivos generamos un identificador temporal derivado de la IP. No
          almacenamos la IP original en la base de datos de aportes. No usamos
          rastreadores de publicidad.
        </p>
        <p>
          Las solicitudes directas a la API llegan al servidor. Evita incluir
          datos personales en las consultas. Al seguir un enlace externo se
          aplica la política del sitio de destino.
        </p>
      </section>
      <More href="/reportar">Solicitar una corrección con una fuente</More>
    </article>
  );
}
