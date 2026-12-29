# Filtraciones EC

Registro ciudadano de exposiciones de datos vinculadas con Ecuador. [Visitar el sitio](https://filtraciones.ec/) · [Panel de edición](https://filtraciones.ec/editor) · [API y formatos](https://filtraciones.ec/datos).

Esta versión incluye 26 fichas con 58 enlaces de referencia diferentes y siete guías. Hay 8 exposiciones documentadas, una filtración en investigación, 13 alertas sin confirmar y 4 respuestas que descartan la exposición. Cada ficha incluye una valoración de gravedad potencial independiente de la verificación de la filtración. Metodología explica otros siete avisos excluidos del conteo. Los recuentos reflejan la revisión del 28 de diciembre de 2026. Este registro reúne información pública sobre incidentes. Evita introducir identificadores personales en las consultas y los textos.

## Abrir en T3 Code

En T3 Code, elige **Add Project → Clone** y pega `https://github.com/jeanmayorga/filtraciones-ec.git`. Usa una cuenta de GitHub con acceso al repositorio privado. Si prefieres guardar la copia junto a tus otros proyectos en macOS, ejecuta en Terminal

```sh
cd ~/Documents/projects
git clone https://github.com/jeanmayorga/filtraciones-ec.git
cd filtraciones-ec
bun install --frozen-lockfile
bun run dev
```

En T3 Code puedes abrir la carpeta `~/Documents/projects/filtraciones-ec`. Sin credenciales, el sitio local usa las 26 fichas públicas de ejemplo. Para el editor, las propuestas y el monitor, configura una base de desarrollo como se explica abajo.

## Avisos del navegador

La variable privada `PUSH_KEYS` contiene el JSON generado una vez con `web-push.generateVAPIDKeys()`. Conserva el par entre despliegues. Aplica la tabla `avisos_push` de schema.sql. El cron procesa hasta 100 suscripciones por ejecución, agrupa los cambios publicados y elimina las suscripciones caducadas. El canal `/feed.xml?cambios=1` identifica cada versión para integraciones externas.

## Verificación

En cada ficha, `incidente.tipo` nombra el hecho específico y `incidente.estado` indica el respaldo que tiene. El campo `filtracion` se revisa por separado. La cifra `personasAfectadas.total` queda en null si la fuente solo habla de cuentas o registros o no ofrece un total verificable de personas en Ecuador. El campo `personasAfectadas.nota` resume el alcance. El filtro histórico `estado=sin_confirmar` incluye las filtraciones en investigación para mantener la compatibilidad. Los filtros nuevos se pueden combinar como en `/api/casos?incidente=confirmado&filtracion=en_investigacion`.

## Administrar el sitio publicado

1. En [Vercel, variables del proyecto](https://vercel.com/paul-mayorgas-projects-ab476131/filtraciones-ec/settings/environment-variables), busca `EDITOR_KEY` en Production. Usa el valor de esa variable en `/editor`. Si necesitas rotar la clave, cámbiala por un secreto aleatorio nuevo y despliega de nuevo.
2. En **Fuentes pendientes** abre la publicación original y comprueba su fecha, alcance y contexto. Contrasta los anuncios con las respuestas oficiales. Usa **Preparar ficha** para trabajar con el enlace. Si el aporte apunta a una ficha existente, el panel abrirá esa ficha para editarla.
3. Indica la fecha del aviso y un identificador estable, por ejemplo `entidad-2026`. Redacta el resumen con tus palabras. Separa los tipos de datos por comas. Una ficha debe enlazar al menos una fuente. Cada hecho de la cronología debe apuntar a una de sus fuentes. Omite nombres de víctimas, muestras de datos, enlaces a archivos filtrados e identificadores privados.
4. Deja el caso como **Borrador privado** mientras lo verificas. Para publicar, selecciona **Pública**, guarda y confirma. Volver a borrador retira la ficha del registro. Las páginas consultan el registro en cada solicitud. La API y el RSS pueden tardar unos minutos en renovar la caché.
5. Marca las propuestas procesadas como revisadas. El botón **Buscar noticias** vuelve a consultar los canales públicos y muestra el resultado por fuente. Si una fuente no responde, revisa su sitio directamente. Termina con **Salir**.

La clave de edición es única y se mantiene en memoria mientras la página está abierta. No hay gestión de usuarios ni identificación individual de editores. El historial de versiones anteriores queda en `revisiones`. El número de versión evita sobrescribir una edición simultánea.

## Arquitectura

- Astro 7.5.3 con renderizado en servidor y componentes interactivos de React. La portada busca y filtra localmente. Los marcadores de instituciones quedan en el navegador.
- Neon PostgreSQL mediante el controlador HTTP. El esquema está en `schema.sql`. La fuente de datos en producción es Neon. `data.json` contiene la carga inicial para instalaciones nuevas y el modo local de lectura.
- API de Astro en Vercel. El formulario solo permite enlaces HTTPS a fuentes aceptadas. Se filtran parámetros y archivos, se agrupan duplicados y se permiten seis envíos por hora por identificador de red temporal. No se admite subir archivos.
- En `vercel.json` el monitor se ejecuta cada día a las 12:30 y 19:30 UTC, las 07:30 y 14:30 de Ecuador continental. Consulta 16 canales, incluidas instituciones públicas, medios y fuentes RSS. Las publicaciones inaccesibles desde el servidor requieren consulta manual. El panel ofrece enlaces directos a Ecuavisa, La Hora y Nestlé Ecuador. El último resumen de cada ejecución se guarda en la tabla `monitor_estado`, separando portales inaccesibles de los que no arrojaron resultados. La orden `node scripts/comprobar-fuentes.mjs` comprueba los canales sin guardar cambios. Conserva las propuestas en la bandeja hasta 90 días, limpia los límites vencidos y nunca publica por su cuenta. El resultado depende de la disponibilidad de cada medio y de sus cambios de formato. Revisa los registros de Vercel y ajusta `lib/monitor.mjs` si dejan de encontrarse titulares.
- Metadatos por página, URL canónica, JSON-LD, tarjeta social, `/robots.txt` y `/sitemap.xml`. El panel está marcado como no indexable. La indexación final depende de cada buscador.
- La aplicación sirve las tipografías RegistroSerif y RegistroSans y una huella con los colores de Ecuador.

## Desarrollo local

Usa Node.js 22.23.4 o posterior y Bun. Desde el directorio del proyecto ejecuta

```sh
bun install --frozen-lockfile
bun run test
bun run dev
```

Abre [localhost](http://localhost:3000/). Sin variables de entorno puedes navegar por las fichas iniciales. Las escrituras y la automatización requieren una base y secretos.

Para habilitar todas las funciones en una **base de desarrollo separada**, copia `.env.example` a `.env.local`. Asigna una cadena de conexión de Neon a `DATABASE_URL`, usa dos valores aleatorios distintos de al menos 32 caracteres para `EDITOR_KEY` y `CRON_SECRET`, y ajusta `SITE_URL` a la dirección local. Puedes generar cada secreto con `openssl rand -hex 32`. Mantén los secretos fuera del repositorio. Solo `SITE_URL` es una variable pública.

```sh
node --env-file=.env.local scripts/init.mjs
bun run build
bun run dev
```

El inicializador crea tablas y el disparador de historial e inserta únicamente las fichas que faltan. Producción ya se inicializó. Usa un proyecto o una rama de Neon independiente para las pruebas. Si cambias el contenido inicial, actualiza las comprobaciones que esperan 26 fichas.

## Pruebas adicionales

Instala por separado las dependencias de comprobación desde la raíz del proyecto. La prueba de persistencia usa PostgreSQL en memoria y fuentes simuladas. Comprueba creación, borradores, historial, conflictos, duplicados, límites y detección de titulares.

```sh
(cd qa && bun install --no-save)
node qa/postgres.mjs
(cd qa && bunx playwright install chromium)
```

Con el servidor local activo y las 26 fichas iniciales, ejecuta `bun run qa/browser.cjs` en otra terminal. Por defecto abre `http://127.0.0.1:3000`. Puedes cambiar la dirección mediante `URL` o la ruta al navegador mediante `CHROME_BIN`. Comprueba las interacciones, los anchos de pantalla, las páginas públicas, varias rutas de API y reglas automáticas de accesibilidad en trece páginas, además de todas las páginas de detalle, sus rutas de API y su inclusión en el mapa del sitio. El análisis automático no sustituye la revisión manual.

## Endpoints

| Ruta | Uso |
| --- | --- |
| GET /api/salud | Conectividad, número de fichas y estado de persistencia |
| GET /api/casos?estado=documentada | Registro filtrado en JSON |
| GET /api/casos?formato=csv | Descarga con los mismos filtros |
| GET /api/casos/registro-civil-2026 | Ficha y fuentes |
| GET /feed.xml | Canal RSS |
| POST /api/mcp | JSON-RPC de solo lectura con la herramienta `buscar_casos` |
| POST /api/reportes | Recibe un objeto JSON con `url` y, si aplica, `caso` |
| POST /api/editor | Lectura, revisión, monitor y edición con autorización Bearer de edición |
| GET /api/cron | Monitor con autorización Bearer independiente |

## Desplegar cambios

El [proyecto de Vercel](https://vercel.com/paul-mayorgas-projects-ab476131/filtraciones-ec) está vinculado a este repositorio privado. Los cambios en `main` se despliegan en producción. Para revisar una versión, compara el commit de [GitHub](https://github.com/jeanmayorga/filtraciones-ec/commits/main/) con el de [Deployments](https://vercel.com/paul-mayorgas-projects-ab476131/filtraciones-ec/deployments). Cuando figure como `Ready`, verifica que [la API de salud](https://filtraciones.ec/api/salud) devuelva `ok: true` y `persistencia: true`.

Las fichas se editan en el panel privado. El archivo `data.json` sirve para inicializar bases nuevas y para el desarrollo sin conexión. Los tres valores posibles de `estado` son `documentada`, `sin_confirmar` y `aclaracion`. Las entradas que ya existían conservan su URL y el panel conserva sus revisiones posteriores. Este paquete no contiene las credenciales, las propuestas privadas ni una copia de la base de producción. Antes de subir cambios a GitHub, ejecuta `bun run test` y `bun run build`. Para un despliegue manual de respaldo, verifica primero el proyecto y el equipo.

```sh
bunx vercel link --project filtraciones-ec --scope paul-mayorgas-projects-ab476131
bunx vercel --prod
```

Para usar un dominio propio, añádelo y verifica sus registros DNS en Vercel. Cambia `SITE_URL` en Production a la URL HTTPS final sin barra al final, configura la redirección de los otros dominios y vuelve a desplegar. Comprueba las URL canónicas, `/sitemap.xml`, `/feed.xml` y el enlace de cada ficha. Después puedes verificar la propiedad en Search Console y enviar el mapa del sitio. No se ha comprado ningún dominio.

La infraestructura usa el plan y los límites de las cuentas conectadas de Vercel y Neon. Vigila su consumo. El registro se inspira en los proyectos de midudev y Brechas México. Cada ficha acredita las fuentes en las que se basa.

## Diseño y licencias

La navegación, la portada, la huella y los estilos del registro adaptan [brechas.es de midudev](https://github.com/midudev/brechas.es/tree/7a4daeb47cda37109e5d737d9a7017900a6ffb73) a Astro 7.5.3. Se incluye la [licencia MIT](public/brechas-LICENSE.txt) del código y la [SIL Open Font License](public/fonts/OFL.txt) de RegistroSerif y RegistroSans. Los logotipos de Nestlé y Facebook proceden del mismo repositorio. Los demás iconos de organizaciones provienen de sus sitios oficiales y se usan para identificar las entidades mencionadas. Los casos y su clasificación se mantienen en el registro ecuatoriano.
