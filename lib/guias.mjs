import { spdp } from "./shared.mjs";
const phish =
  "https://consumidor.ftc.gov/articulos/como-reconocer-y-evitar-las-estafas-de-phishing";
const keys =
  "https://consumidor.ftc.gov/articulos/proteja-su-informacion-personal-contra-los-piratas-informaticos-y-estafadores";
const cod =
  "https://consumidor.ftc.gov/alertas-para-consumidores/2024/03/que-es-un-codigo-de-verificacion-y-por-que-me-lo-pediria-alguien";
export const guides = [
  {
    id: "cedula",
    datos: ["Identidad", "Cédulas", "Fotos de cédula", "Cédula", "Pasaportes"],
    name: "Cédula y datos de identidad",
    title: "¿Qué hago si se filtró mi cédula?",
    summary:
      "Cómo reaccionar si alguien intenta usar tu identidad para un trámite o un crédito.",
    steps: [
      [
        "Comprueba el aviso",
        "Si alguien te pide una foto de tu cédula o una selfie por mensaje, interrumpe la conversación. Busca por tu cuenta el canal oficial de la entidad para consultar el motivo del contacto.",
      ],
      [
        "Pregunta qué quedó expuesto",
        "Pide a la organización que detalle qué datos se vieron afectados y qué medidas tomó. Guarda el aviso original y cualquier respuesta en un lugar privado.",
      ],
      [
        "Actúa ante trámites desconocidos",
        "Si aparece una cuenta o gestión que no reconoces, contacta de inmediato a la entidad responsable por su canal oficial. Solicita un número de seguimiento y conserva las pruebas.",
      ],
    ],
    links: [
      ["SPDP · cómo presentar una denuncia", spdp],
      [
        "Primicias · alertas de identidad",
        "https://www.primicias.ec/ciencia-tecnologia/registro-civil-filtracion-datos-biometricos-personales-cedulas-consejos-ecuador-122079/",
      ],
    ],
  },
  {
    id: "telefono-y-correo",
    datos: [
      "Contacto",
      "Teléfonos",
      "Correo institucional",
      "Correos",
      "Direcciones",
      "Correo electrónico",
    ],
    name: "Teléfono y correo",
    title: "¿Cómo identifico un mensaje falso?",
    summary:
      "Reconoce intentos de engaño que usan tu nombre, teléfono o placa para parecer legítimos.",
    steps: [
      [
        "Desconfía de la urgencia",
        "Los mensajes sobre multas, bloqueos o premios buscan que actúes de inmediato. Que incluyan tu placa o nombre no demuestra que el remitente sea auténtico.",
      ],
      [
        "Verifica por otra vía",
        "Entra directamente a la aplicación o al portal oficial. Evita usar enlaces y números de teléfono incluidos en el mensaje inesperado.",
      ],
      [
        "Protege tus accesos",
        "Nunca dictes códigos de verificación a quien te contacte. Si ya compartiste tus credenciales, cambia la clave desde un dispositivo confiable y cierra sesiones desconocidas.",
      ],
    ],
    links: [
      ["FTC · mensajes engañosos", phish],
      [
        "Primicias · falsos cobros de tránsito",
        "https://www.primicias.ec/ciencia-tecnologia/precauciones-ant-estafas-mensajes-filtracion-datos-personales-ecuador-121517/",
      ],
    ],
  },
  {
    id: "cuentas-bancarias",
    datos: [
      "Tarjetas parciales",
      "Tarjetas",
      "Pagos",
      "Cuentas bancarias",
      "Finanzas",
    ],
    name: "Tarjetas y cuentas bancarias",
    title: "¿Qué hago si se exponen mis datos bancarios?",
    summary:
      "Pasos para comunicarte con tu banco y revisar operaciones sospechosas.",
    steps: [
      [
        "Contacta a tu banco",
        "Usa la aplicación oficial o llama al número impreso en tu tarjeta. Si ves cargos extraños o expusiste datos de pago, solicita el bloqueo y consulta si debes reemplazar la tarjeta.",
      ],
      [
        "Revisa movimientos",
        "Identifica fechas, montos y comercios que no reconoces. Comunícalos a tu banco y guarda el comprobante del reclamo.",
      ],
      [
        "No compartas códigos",
        "Nadie que te llame para “proteger” la cuenta necesita que le dictes un código. No transfieras dinero a una supuesta cuenta segura.",
      ],
    ],
    links: [
      ["FTC · códigos de verificación", cod],
      ["FTC · suplantación", phish],
    ],
  },
  {
    id: "contrasenas",
    datos: ["Contraseñas", "Claves", "Credenciales"],
    name: "Contraseñas y accesos",
    title: "¿Qué hago si se filtró mi contraseña?",
    summary:
      "Recupera el control de tus cuentas y evita que una contraseña repetida afecte varios servicios.",
    steps: [
      [
        "Asegura primero tu correo",
        "Entra directamente en la página oficial. Cambia tu clave y comprueba el teléfono y correo de recuperación. Si perdiste el acceso, usa la recuperación oficial.",
      ],
      [
        "Reemplaza las claves repetidas",
        "Cambia la contraseña en cada sitio donde usabas la misma. Un gestor puede ayudarte a generar y guardar claves distintas y largas.",
      ],
      [
        "Cierra las sesiones abiertas",
        "Revisa los dispositivos conectados, elimina accesos desconocidos y activa la verificación en dos pasos donde esté disponible.",
      ],
    ],
    links: [
      ["FTC · seguridad de cuentas", keys],
      ["FTC · códigos de verificación", cod],
    ],
  },
  {
    id: "datos-privados",
    datos: [
      "Historia clínica",
      "Resultados de laboratorio",
      "Datos de salud",
      "Registros de salud",
      "Salud",
      "Vida privada",
    ],
    name: "Información privada y de salud",
    title: "¿Qué hago si publicaron información privada?",
    summary:
      "Cómo documentar lo ocurrido sin contribuir a la difusión de información sensible.",
    steps: [
      [
        "Evita compartir el contenido",
        "No reenvíes listados ni datos de otras personas. Guarda en privado la fecha, la dirección de la publicación y los avisos que recibiste.",
      ],
      [
        "Pide una revisión",
        "Usa el canal de privacidad del sitio o de la institución responsable para reportar la exposición. Conserva la constancia de tu solicitud.",
      ],
      [
        "Consulta los canales oficiales",
        "Revisa los requisitos actualizados de la Superintendencia de Protección de Datos Personales para presentar una denuncia. El registro ciudadano no tramita denuncias oficiales.",
      ],
    ],
    links: [
      ["SPDP · cómo denunciar", spdp],
      ["SPDP · comunicados oficiales", "https://www.spdp.gob.ec/prensa/"],
    ],
  },

  {
    id: "biometria",
    datos: ["Huellas", "Rostros", "Biometría"],
    name: "Huellas y reconocimiento facial",
    title: "¿Qué hago ante una alerta biométrica?",
    summary:
      "Distingue una alerta de una exposición verificada y consulta qué se conservó.",
    steps: [
      [
        "Identifica el dato",
        "Pregunta a la entidad si guarda fotos, imágenes de huellas o plantillas biométricas y qué elementos resultaron afectados.",
      ],
      [
        "Pide alternativas",
        "Consulta qué opciones de verificación adicionales ofrece la entidad. Evita enviar selfies a quien te contacte por mensaje para validar una cuenta.",
      ],
      [
        "Documenta incidencias",
        "Si detectas accesos o trámites desconocidos, solicita una revisión al responsable y guarda su respuesta.",
      ],
    ],
    links: [
      [
        "SPDP · tratamiento biométrico",
        "https://www.spdp.gob.ec/docs/consultas-absueltas/2026-2/oficio-n-spdp-igrd-2026-514-o/",
      ],
      ["Modelos de solicitud", "/derechos"],
    ],
  },
  {
    id: "credito-fraudulento",
    datos: ["Créditos", "Historial crediticio", "Datos crediticios", "Deudas"],
    name: "Créditos y suplantación",
    title: "¿Aparece una deuda que no reconoces?",
    summary:
      "Cómo contrastar tu historial e impugnar una operación desconocida.",
    steps: [
      [
        "Verifica el registro",
        "Entra desde la Superintendencia de Bancos al Registro de Datos Crediticios y revisa las entidades, fechas y valores.",
      ],
      [
        "Reclama por escrito",
        "Usa los canales oficiales del acreedor, solicita el respaldo de la operación y deja constancia de tu desconocimiento. Conserva el número del reclamo.",
      ],
      [
        "Solicita la rectificación",
        "Pide al responsable que revise la información inexacta. Si sospechas suplantación, conserva las pruebas y consulta a Fiscalía.",
      ],
    ],
    links: [
      [
        "Superintendencia de Bancos · Registro de Datos Crediticios",
        "https://www.superbancos.gob.ec/bancos/registro-de-datos-crediticios/",
      ],
      ["Fiscalía", "https://www.fiscalia.gob.ec/"],
      ["SPDP · solicitudes", "https://servicios.spdp.gob.ec/solicitud"],
    ],
  },
];

export function mencionaDatos(caso, guia) {
  return caso.datos.some((dato) => guia.datos.includes(dato));
}
