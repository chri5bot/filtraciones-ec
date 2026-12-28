import { fecha } from "../../lib/shared.mjs";
import { otros } from "../../lib/revision.mjs";
import { Intro, More, External, Flag } from "../../components/ui";
import Link from "next/link";
import { meta } from "../../lib/seo.mjs";
export const metadata = meta(
  "Proyecto y metodología",
  "Cómo verificamos las filtraciones, estimamos el riesgo y revisamos correcciones en el registro ciudadano de Ecuador.",
  "/metodologia",
);
export default function About() {
  return (
    <>
      <Intro
        kicker={
          <>
            <Flag />
            Proyecto independiente
          </>
        }
        title="Cómo verificamos cada caso"
      >
        Filtraciones EC reúne información pública para que puedas entender qué
        ocurrió, qué está por comprobarse y cómo actuar.
      </Intro>
      <div className="wrap block split">
        <div className="article">
          <section>
            <h2>¿Qué entra en el registro?</h2>
            <p>
              Buscamos un vínculo verificable con personas en Ecuador y una
              fuente identificable. Contrastamos comunicados de entidades,
              boletines oficiales, investigaciones técnicas y prensa. Varios
              artículos que repiten un mismo informe cuentan como un solo
              origen.
            </p>
            <p>
              Un ataque que interrumpió un servicio o una sanción por falta de
              consentimiento no bastan para afirmar que se divulgaron datos.
              Incluimos también publicaciones indebidas, como una lista abierta
              con información privada.
            </p>
          </section>
          <section>
            <h2>Cómo leemos los tres indicadores</h2>
            <p>
              <strong>Incidente.</strong> Comprobamos primero qué ocurrió, por
              ejemplo, un ciberataque, un cierre temporal o la publicación de un
              archivo. Una denuncia por sí sola no confirma el hecho denunciado.
            </p>
            <p>
              <strong>Filtración de datos.</strong> Evaluamos por separado si
              alguien accedió a información sin autorización o si quedó
              expuesta. Indicamos la posición de la entidad cuando rechaza la
              alerta.
            </p>
            <p>
              <strong>Personas afectadas.</strong> Solo mostramos un total
              cuando las fuentes acreditan cuántas personas distintas en Ecuador
              sufrieron la exposición. Una cifra desconocida no equivale a cero.
            </p>
          </section>
          <section>
            <h2>Estados de la filtración</h2>
            <p>
              <strong>Documentada.</strong> Una entidad, autoridad o
              investigación técnica respalda la exposición. Eso no demuestra que
              todos los usuarios estén afectados.
            </p>
            <p>
              <strong>En investigación.</strong> Una fuente reciente confirma
              que se evalúa si hubo exposición de datos. Este grupo se cuenta
              aparte de los casos documentados.
            </p>
            <p>
              <strong>Sin confirmar.</strong> Un medio identificable o una
              autoridad informó de una posible exposición. Puede existir una
              denuncia o una investigación sin que se demuestre la filtración.
              Una investigación antigua sin novedades recientes queda en este
              grupo. Cuando solo hay una fuente se advierte en la ficha.
            </p>
            <p>
              <strong>Descartada por la entidad.</strong> La entidad descartó la
              exposición o respondió a una alerta sin que se haya acreditado una
              divulgación. Si también existe una investigación de la autoridad
              de control sobre la alerta, la mantenemos como pendiente de
              confirmación.
            </p>
            <p>
              Solo las exposiciones documentadas reciben un nivel de riesgo. El
              registro reúne información sobre el incidente y sus fuentes, sin
              publicar bases de personas afectadas.
            </p>
          </section>
          <section>
            <h2>Cómo leemos las cifras</h2>
            <p>
              La fecha de referencia es la del aviso o de una publicación
              citada. Agrupamos novedades del mismo episodio y contamos una
              alerta compartida por un proveedor una sola vez. Cuentas,
              registros y personas son unidades diferentes.
            </p>
            <p>
              El registro es parcial. Que una empresa no aparezca aquí no
              garantiza que no haya tenido incidentes. Los puntos sobre el mapa
              son ilustrativos y no indican lugares afectados.
            </p>
          </section>
          <section>
            <h2 id="otros-avisos">Otros reportes revisados</h2>
            <p>
              Estos avisos quedan fuera de las estadísticas por falta de
              evidencia sobre una exposición de datos personales o su alcance en
              Ecuador.
            </p>
            {otros.map((x) => (
              <p key={x.url}>
                <strong>
                  {x.nombre} · {fecha(x.fecha)}.{" "}
                </strong>
                {x.texto} <External href={x.url}>{x.medio}</External>
              </p>
            ))}
          </section>
          <section>
            <h2>Fuentes y correcciones</h2>
            <p>
              Los aportes y titulares detectados pasan por revisión humana. La
              ficha incluye los enlaces, el alcance conocido y la versión de la
              institución cuando está disponible. Cualquier persona o entidad
              puede proponer una corrección con una fuente pública.
            </p>
            <More href="/reportar">Enviar una fuente o corrección</More>
          </section>
        </div>
        <aside className="aside">
          <div className="panel">
            <h3>Riesgo para las personas</h3>
            <p>
              Estimación editorial según el daño potencial. No es una
              calificación oficial.
            </p>
            {[
              [
                "Muy alto",
                "Datos de salud o de pago que permiten realizar cargos.",
              ],
              ["Alto", "Cédula, claves, finanzas o información íntima."],
              ["Medio", "Contacto y perfil que facilitan engaños dirigidos."],
              ["Bajo", "Un correo aislado sin datos adicionales."],
            ].map(([a, b]) => (
              <p key={a}>
                <strong>{a}.</strong> {b}
              </p>
            ))}
          </div>
          <div className="panel">
            <h3>Fuentes de consulta</h3>
            {[
              ["SPDP", "https://www.spdp.gob.ec/prensa/"],
              ["Fiscalía", "https://www.fiscalia.gob.ec/secciones/boletines/"],
              ["EcuCERT", "https://www.ecucert.gob.ec/estadisticas/"],
              ["Primicias", "https://www.primicias.ec/tag/filtracion-datos/"],
              [
                "Ecuavisa",
                "https://www.ecuavisa.com/tema/filtracion-de-datos-t110765",
              ],
            ].map(([a, b]) => (
              <div key={a}>
                <External href={b}>{a}</External>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
