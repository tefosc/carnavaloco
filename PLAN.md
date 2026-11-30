# Plan del sitio: qué hay y qué falta

Revisión local del 30 de noviembre de 2026. El carnaval 2027 es del **sábado 6 al miércoles 10 de febrero**.

Este archivo es para ponerse al día rápido. Los detalles técnicos (cómo correr el proyecto, dónde está cada dato, cómo regenerar el mapa) están en el [README](README.md).

## Versión 2027 en local

### Preparar el día y salir al carnaval

- Desde la agenda se puede elegir o quitar una jornada favorita. La elección aparece en el inicio, en el perfil y en la pantalla sin señal. «Añadir al calendario» descarga el día por separado. Al cambiar de día en el mapa, «Volver a la jornada» abre el detalle correspondiente.
- Las cinco jornadas del 6 al 10 de febrero de 2027 siguen previstas por calendario. Al 30 de noviembre de 2026 la revisión no encontró un programa municipal que confirme sus horas, lugares y recorridos. Las referencias históricas conservan su año. Cuando llegue el programa, hay que actualizar cada campo y comprobar la portada, el mapa y los calendarios. [Datos de la agenda](src/data/carnaval2027.ts)
- La guía mantiene sus 25 consejos a la vista. Las fichas revisadas incluyen fuentes y fecha. Sus ocho enlaces telefónicos permiten iniciar una llamada, incluidas las dos centrales locales del SAMU. Las restricciones de juego, horarios y desvíos de 2027 quedan pendientes de publicación municipal. [Contenido de la guía](src/data/guia.ts)
- Las 26 fichas de barrio muestran los datos disponibles y una sola invitación a aportar. San Sebastián, Chontapaccha, Mollepampa y Santa Apolonia tienen notas documentadas con enlaces a sus fuentes. Los aportes conservan el borrador de WhatsApp cuando falta señal. [Consejos por barrio](src/data/consejos-barrios.ts)

### Encontrar, entender y volver

- El archivo de fuentes se puede buscar por barrio, tema, año o medio en los dos idiomas. Los enlaces a referencias concretas abren la sección correspondiente. La búsqueda queda en la URL al volver atrás.
- El glosario aparece al entrar en Habla. Los términos del cancionero llevan a su definición y el botón Atrás recupera la copla y el filtro. La Fiesta enlaza a jornadas que documentan sus personajes. Historia enlaza a las ediciones suspendidas de 2021 y 2022.
- El mensaje de un QR incompleto o inválido permite ir a la agenda. La página sin señal muestra el recorrido favorito, el perfil y las credenciales disponibles en ese dispositivo.
- La invitación móvil a instalar la app aparece antes del pie, dentro de la página. Ambos idiomas usan una identidad de instalación común y mantienen sus propios accesos y dirección de inicio. Las rutas privadas se excluyen del sitemap.

### Comprobaciones

- Se revisaron los destinos de los enlaces internos de 114 documentos HTML. En Chrome se probaron 25 rutas a 320, 390 y 1440 px.
- La prueba de navegador recorre el perfil, las jornadas, los barrios y la guía. También comprueba la instalación, el plano sin red, las descargas y la recuperación tras una actualización fallida. Una prueba independiente comprueba el sitemap y los dos manifiestos. [Pruebas](tests/sin-conexion.test.mjs)

### Pendiente de comprobación en dispositivos y producción

- Abrir la app instalada en un iPhone y en un Android de gama media. Probar una instalación anterior en inglés al actualizarla, el teclado con el menú abierto y la navegación en modo avión.
- Medir el tiempo hasta poder mover el mapa 3D en un teléfono físico. Tras publicar, comprobar en el dominio de producción las imágenes al compartir y las URL canónicas.
- Incorporar nuevos consejos de los barrios con su procedencia y completar los datos de 2027 a medida que los anuncie la organización.

Las cuentas, los tirajes de credenciales, las compras y los canjes corresponden a una entrega posterior. La credencial actual se firma en el navegador. Las 24 variantes de personajes quedan para revisión artística.

## Para empezar

```sh
pnpm install          # dependencias (y el Node 24 que pide el proyecto)
npx skills install    # skills del asistente de IA, desde skills-lock.json
pnpm dev              # http://localhost:4321
```

**Las skills no están en el repositorio:** sus carpetas (`.claude/skills/`, `.agents/`, `.taste-skill/`) están en el `.gitignore`. Lo que sí se sube es `skills-lock.json`, con el repositorio y el commit exacto de cada una. `npx skills install` las baja en esas mismas versiones y las conecta con Claude Code. Para ver qué haría sin instalar nada: `npx skills install --dry-run`. Si usas otro asistente, `npx skills --help` muestra cómo elegirlo con `--agent`.

| Skill | Para qué se usó |
| --- | --- |
| `astro` | Cómo trabajar con Astro: páginas, componentes, colecciones de contenido |
| `frontend-design` | Dirección visual del sitio (el estilo chicha) |
| `design-taste-frontend` | Revisar que el diseño no se vea genérico |
| `web-design-guidelines` | Revisar la interfaz contra buenas prácticas (accesibilidad, formularios, foco) |
| `modern-web-guidance` | Buenas prácticas actuales de HTML, CSS y JS antes de programar (scroll, instalación, mapas) |
| `context7-cli` | Documentación al día de librerías (MapLibre, Astro) con `npx ctx7` |
| `ub-mode` | Principios para escribir y cambiar código |

Para actualizarlas a la última versión: `npx skills update -p` (cambia `skills-lock.json`; súbelo después).

---

## Lo que ya está hecho

### El sitio

- Web en Astro 7, estática, publicada en Vercel desde la rama `main`.
- La cabecera queda visible al desplazarse en escritorio y móvil. Los enlaces a secciones dejan espacio para que sus títulos queden a la vista.
- Estilo «afiche chicha + raso de clon»: colores planos del satín de los disfraces, titulares con contorno y sombra dura, bordes en zigzag, banderolas, sellos y afiches pegados.
- Páginas: inicio, **2027**, guía para visitantes, la fiesta, ediciones 2017–2026 (una página por año), barrios, coplas, habla, historia y fuentes, 404 y «sin señal».
- Fotos de Wikimedia Commons con su crédito, y una sección de fuentes con todo lo citado. En el texto no se pone «según tal medio».
- Imagen para compartir en WhatsApp y redes, distinta para cada página; sitemap, `robots.txt` y Vercel Analytics (falta activarlo en el panel, ver abajo).

### Carnaval 2027

- **Programa día por día** con estado independiente de hora, lugar y recorrido. Cada jornada enlaza a su mapa, calendario y edición anterior.
- **Calendario** para agregar a Google Calendar o descargar (`.ics`).
- **«Hoy en el carnaval»**: del 6 al 10 de febrero, el inicio y `/2027/` cambian solos la cuenta regresiva por lo que toca ese día. Muestran hora, lugar y lo que viene mañana; la agenda marca el día de hoy y el mapa abre con su ruta. Para verlo antes de tiempo: `/?fecha=2027-02-08`.
- **Gran Corso 2026**: el archivo de la edición muestra los cinco sectores del croquis municipal, con mapa 3D, respaldo sin conexión y una ubicación sugerida por sector. También se puede abrir desde la banderola del lunes.
- **Patrullas y Comparsas 2026**: la banderola del domingo enlaza al recorrido histórico desde el estadio hasta el jr. del Comercio, con mapa 3D, plano sin conexión y cuatro puntos sugeridos para verlo.
- **Entrada, Velorio y Entierro 2026**: mapas 3D automáticos y planos disponibles sin conexión. La Entrada muestra las calles de referencia entre la av. Independencia y el acceso a la explanada del Qhapaq Ñan por La Cantuta. El Velorio muestra el acceso al complejo. El Entierro sigue el programa municipal hasta Los Baños del Inca.
- **Navegación entre eventos de 2026**: enlaces con el nombre y la fecha para pasar del Gran Bando a cualquiera de los cinco días centrales en orden, en ambos idiomas y sin conexión.
- **Guía de los cinco días centrales de 2026**: atajos desde la portada de cada ficha, composición propia por día y contenido bilingüe sobre los preparativos, el concurso de patrullas y comparsas, el Gran Corso, el resultado del Velorio y el cierre en Los Baños del Inca.
- **Mapa general de 2027**: abre en 3D al entrar en pantalla si hay conexión. El plano y el selector de jornadas siguen disponibles sin conexión.
- **Mapa de recorridos** sobre las calles reales de OpenStreetMap:
  - Plano en el estilo de la web: se elige un día y su ruta se dibuja desde donde sale.
  - Se puede alternar entre el plano y la vista 3D con relieve y edificios de MapLibre.

### Coplas

- Cancionero con filtro por tema. Cada verso lleva su **«bis»** (se canta dos veces).
- Juego «Completa la copla», para elegir la palabra que rima.
- **«Arma tu copla»**:
  - Cada quien escribe sus cuatro versos; un contador de sílabas avisa si rima el segundo con el cuarto y sugiere palabras que riman.
  - Se lleva la copla como **imagen en estilo chicha**, para descargar o mandar por WhatsApp.
  - Todo pasa en el teléfono: no se envía nada a ningún servidor.

### Para usar en la fiesta

- **Funciona sin señal**: con abrir la web una vez con internet, queda guardada en el teléfono. El mapa 3D queda fuera de la descarga y solo está disponible con internet (sin señal se usa el mapa plano). Si se pierde la conexión, aparece un aviso.
- **Se puede instalar como app** desde Chrome en Android, con su ícono. En el teléfono sale un botón flotante «Instalar app» abajo a la derecha, en todas las páginas (se puede cerrar con la ×; no vuelve por dos semanas), y otro en «Si vas», en `/2027/`. La lógica está en `src/lib/instalar.ts`.
- **Menú del teléfono**: botón «Menú» (hamburguesa) en la cabecera; los enlaces se abren y se cierran con él, y también con Escape. Sin JavaScript quedan a la vista.

### Pintura

- Manchas por toda la web: salpicones, manos pintadas, globos reventados, chorreados, brochazos y talco, en los bordes de cada sección. Cada una se pinta sola cuando aparece en pantalla: el salpicón revienta y suelta sus gotas, la mano se estampa, el chorreado cae.
- En la portada, «Echar pintura» o tocar el fondo deja manchas y manos.

### Historial

| Commit | Qué entró |
| --- | --- |
| `fbe7c39` | Sitio base con Astro 7 |
| `ce30d3f` | Página del Carnaval 2027, arreglos de selección y textos |
| `3bb2f18` | Arreglo de la página en blanco al alejar en el teléfono |
| `b6b3d8e` | Mapa 2D y 3D, juego de coplas, barrios, imágenes para compartir, calendario |
| `31d1523` | Recorrido por día dibujado desde su salida; ajustes del mapa 3D |
| `557c8aa` | «bis» en las coplas |
| `7cdd287` | «Hoy en el carnaval» |
| `4ca61c0` | Funciona sin señal y se instala como app |
| `03dc08a` | «Arma tu copla» |
| `43e6477` | Pintura por toda la web; datos nuevos de historia y comida |
| `cb06636` | Este plan y cómo instalar las skills |
| `fa188de` | Las manchas se pintan solas al aparecer en pantalla |

---

## Lo que falta, con fecha

### Ya

- [ ] **Activar Vercel Analytics** en el panel del proyecto (pestaña Analytics). El código ya está, pero no cuenta visitas hasta activarlo.
- [ ] **Probar en un teléfono de verdad**, en el sitio publicado:
  - [ ] Abrir la web con señal, pasar a modo avión y volver a abrirla. Debería cargar, con el aviso «Sin conexión» abajo.
  - [ ] En Chrome de Android, el botón «Instalar en el teléfono» de `/2027/` (sección «Si vas»).
  - [ ] En «Arma tu copla», «Compartir» hacia WhatsApp.
  - [ ] El mapa 3D en un celular de gama media.
- [ ] Si se usa un dominio propio, definir `SITIO_URL` en Vercel. Así las imágenes al compartir y el sitemap apuntan a ese dominio.

### Cuando se publique el programa oficial de 2027

Revisar las publicaciones de la Municipalidad Provincial de Cajamarca y registrar la fecha del documento consultado.

- [ ] En `src/data/carnaval2027.ts`, llenar la `hora` de cada día y corregir `lugar` si cambia. Actualizar el estado de cada campo y su fuente. Marcar el programa completo como oficial cuando corresponda.
- [ ] Llenar las `fecha` de las actividades previas: pregón, bando, concurso de tradiciones y elección de reinas.
- [ ] **Gran Corso**: confirmar el recorrido y el sentido. Ahora se dibuja de norte a sur por la Vía de Evitamiento, pero es una suposición. Para cambiarlo, edita el punto de salida en `src/data/recorridos.ts`. Si el recorrido cambia de calles, ver «Mapa de recorridos» en el README.
- [ ] Revisar los demás recorridos: los tramos punteados del mapa son aproximados.
- [ ] **Serenata por el 173.º aniversario de Cajamarca**: carnavalcajamarca.com dice (12 de nov. de 2026) que sería el **sábado 2 de enero de 2027** en la explanada del Qhapaq Ñan, y no en la Plaza de Armas. Lo anunció el alcalde electo; no hay hora ni artistas. **No está confirmada en otra fuente** (la creación del departamento fue el 3 de enero de 1854, así que la fecha es creíble). Confirmarla con la Municipalidad o el Gobierno Regional antes de ponerla en `previas` de `src/data/carnaval2027.ts`.

### Después del carnaval (desde el 11 de febrero de 2027)

- [ ] Agregar la edición 2027 en `src/data/ediciones.json`, con lo que pasó, la reina y las cifras.
- [ ] Preparar 2028. La cuenta regresiva del inicio ya salta sola al año siguiente, pero `/2027/` y `src/data/carnaval2027.ts` son de 2027. Conviene volverlos genéricos («próximo carnaval») o copiarlos para 2028.

---

## Guía para el que viene de fuera

**Hecha (primera versión):** [`/guia/`](src/pages/guia.astro), con los datos en `src/data/guia.ts`, en el menú, enlazada desde «Si vas» en `/2027/` y con sus fuentes en `/fuentes/`. Tiene seis secciones: cómo llegar, dónde quedarse, altura y clima, qué llevar, reglas y convivencia, y emergencias. Cada dato lleva su fuente; los de fuente débil llevan el aviso «Verifícalo». Se guarda sola para usarla sin señal.

**Lo que se descubrió al investigar:**

- **No hay reglas oficiales para el visitante.** La Ordenanza 908-CMPC (octubre de 2024) y su reglamento organizan el carnaval institucional (concursos, corso, comités); no dicen nada del agua, la pintura, los globos ni el alcohol que vende o consume el público. La guía lo dice así y no inventa normas. La costumbre de la pintura solo el primer día queda marcada «Verifícalo».
- **`gob.pe` bloquea la lectura automática** (error 418, también en un navegador). Los datos de ahí (la nota del Minsa sobre el soroche, la página de teléfonos de emergencia) se tomaron de resúmenes de búsqueda y están marcados «Verifícalo».

**Pendiente de la guía:**

- [ ] **Abrir a mano en un navegador** y confirmar: [la nota del Minsa sobre mal de altura](https://www.gob.pe/institucion/minsa/noticias/1374711-minsa-recomendaciones-para-prevenir-el-mal-de-altura-durante-los-viajes-por-semana-santa) y [teléfonos de emergencia](https://www.gob.pe/547). Si coincide, quitar el «Verifícalo» (`verificar: true` en `src/data/guia.ts`).
- [ ] **Aerolíneas y buses:** los vuelos y las horas de bus salen de agregadores sin fecha. Confirmar en las webs de LATAM, JetSMART, Star Perú, SKY y de las empresas de bus (Civa, Móvil Bus, Línea). Chiclayo–Cajamarca no tiene tiempo publicado.
- [ ] **Clima:** se usó Climate-data.org vía Wikipedia. Cambiarlo por datos de SENAMHI.
- [ ] **Preguntar a la Municipalidad** si hay normas sobre agua, pintura, alcohol y tránsito para el público (bando, decreto de alcaldía u otra ordenanza), y si la 908-CMPC sigue vigente. Se publica en municaj.gob.pe.
- [ ] **Teléfono del serenazgo de Cajamarca:** solo apareció en una página de otra institución; no se publicó.
- [ ] **Precios** de pasajes, hospedaje, palcos y globos: no hay fuente confiable (ver «Presupuesto», abajo). No se pusieron en la guía.
- [ ] **Postas y centros de salud** de la ciudad: solo se nombra el Hospital II de EsSalud.
- [ ] **Revisar todo en enero**, cuando salga el programa oficial, y cada año: la fecha de revisión está en `revisadoEn` de `src/data/guia.ts`.

**Presupuesto (no incluido en la guía):** [la guía de costos de carnavalcajamarca.com](https://carnavalcajamarca.com/cuanto-cuesta-viajar-al-carnaval-de-cajamarca-2027/) no es confiable para citarla: casi todas las cifras son estimaciones propias sin fuente ni fecha, y se contradice entre sus dos tablas. Orden de magnitud: bus Lima–Cajamarca de S/ 70 a S/ 230 por tramo en 2026, avión de S/ 400 a S/ 650 ida y vuelta, hotel a unos S/ 294 por noche en febrero de 2027. Sin precios de palcos ni de globos (el único dato fechado es el de 2024: globos seis por un sol, balde grande S/ 30, palcos de S/ 20 a S/ 100). Para publicarlo, pedir los precios reales a empresas de transporte y hoteles, o citar prensa con fecha.

---

## Versión en inglés

**Estado en la revisión local.** Las rutas en inglés están integradas en `main`. Sigue pendiente la revisión humana de las traducciones, en especial la guía. Antes de empezar, leer el [README](README.md) y la sección «Para empezar», de arriba.

### Decisiones ya tomadas

- **Rutas traducidas:** español en `/` y inglés en `/en/` usando `i18n` de Astro (`prefixDefaultLocale: false`):
  - `/` ↔ `/en/`
  - `/2027/` ↔ `/en/2027/`
  - `/guia/` ↔ `/en/guide/`
  - `/la-fiesta/` ↔ `/en/the-festival/` (antes `/en/the-party/`, que ahora redirige con un 301 de `vercel.json`)
  - `/ediciones/` ↔ `/en/editions/` (y `/en/editions/[anio]/`)
  - `/barrios/` ↔ `/en/neighborhoods/` (y `/en/neighborhoods/[id]/`)
  - `/coplas/` ↔ `/en/coplas/`
  - `/habla/` ↔ `/en/slang/`
  - `/historia/` ↔ `/en/history/`
  - `/fuentes/` ↔ `/en/sources/`
  - `/sin-conexion/` ↔ `/en/offline/`
- **Selector de idioma** (`src/components/SelectorIdioma.astro`), con cada idioma nombrado en su propio idioma («Español», «English») y sin banderas. En la cabecera de escritorio es un botón con el otro idioma y un globito de diálogo amarillo con su código («EN», «ES»); en el menú del teléfono y en el pie salen los dos lado a lado, con el actual relleno. Lleva a la misma página en el otro idioma y la abre a la misma altura de lectura (las dos versiones comparten los `id` de sus secciones). En Chrome y Edge, la otra versión se deja lista por adelantado al acercarse al botón (Speculation Rules), así el cambio es instantáneo; esas precargas no cuentan como visita en Vercel Analytics hasta que se abren (ver `src/layouts/Base.astro`); si esa página aún no existe en inglés, a `/en/`. Guarda la elección en `localStorage` y **no redirige automáticamente** según el idioma del navegador. Con `hreflang` en `<head>` (solo cuando la página par existe) y `lang` correcto en `<html>`.
- **Estructura de datos:** campos por idioma (`{ es, en }`) en los mismos archivos de datos para no duplicar fuentes, fechas, colores ni coordenadas.
- **Qué NO se traduce:** las coplas (se pierde la rima) y las palabras del habla (`shulca`, `yunza`, `poto`…). Se dejan en español, marcadas con `lang="es"`, y se les agrega una glosa en inglés. Los nombres propios («Cajamarca», barrios, «Gran Corso»…) llevan `translate="no"`.
- **«Arma tu copla» y «Completa la copla» en `/en/coplas/`:** se mantienen ambos con interfaz en inglés y una nota breve aclarando que las coplas y las rimas son en español.
- **Tono:** inglés claro para un visitante que no conoce el Perú; explicar lo que en español se da por sabido (qué es la yunza, qué es un corso). Las fuentes citadas se quedan como están (en español), con la fecha.
- **Fechas y horas:** usar el idioma de la página en cada `Intl.DateTimeFormat` y `Intl.ListFormat`. Zona horaria sigue siendo la de Perú (`America/Lima`).
- **Manifiesto (`manifest.webmanifest`):** un único manifiesto en la raíz (`/manifest.webmanifest`) para que la app instalada conserve un solo `id: '/'` y `scope: '/'`.
- **Traducciones:** las hace el agente, pero **alguien que hable inglés bien debe revisarlas** antes de publicar, sobre todo la guía, que da datos de seguridad y salud.

### Fases

1. **Fase 1 — Base e infraestructura (sin páginas `/en/` todavía):**
   - [x] Configurar `i18n` en `astro.config.mjs` y `@astrojs/sitemap` (con `i18n` y exclusión de `/en/offline`).
   - [x] Crear diccionario de interfaz (`src/i18n/es.ts`, `src/i18n/en.ts`, `src/i18n/rutas.ts`, `src/i18n/index.ts`) con `t(idioma)` y mapa de rutas bilingüe.
   - [x] `Base.astro`: recibir `idioma`, poner `lang`, `hreflang`, `og:locale`, `og:locale:alternate`, `og:image:alt` y `canonical` por idioma, más textos de avisos sin señal e «Instalar app».
   - [x] `Cabecera.astro` y `Pie.astro`: enlaces por idioma, botón «ES | EN» (cabecera, menú del teléfono y pie) y panel de borradores de WhatsApp traducible.
   - [x] Pasar el idioma a los formateadores de fecha y scripts de cliente (`fechas.ts`, `hoy.ts`, `agenda-portada.ts`, `barrios.ts`, `aniversarios.ts`, `aniversario-barrio.ts`, `mapa3d.ts`, `Banderolas`, `CartelEdicion`, `CartelProximo`, `HoyEnElCarnaval`, `AgendaPortada`, `Instalar`, `MapaRecorridos`, `ContadorProximamente`).
   - [x] Preparar imágenes para compartir (`src/lib/og.ts`, `src/data/og.ts`, `src/pages/og/[clave].png.ts`) con soporte para claves en inglés (`en-*`).
2. **Fase 2 — Páginas prioritarias (`/en/`, `/en/2027/`, `/en/guide/`):**
   - [x] Traducir datos de `carnaval2027.ts`, `guia.ts`, `recorridos.ts` y `fotos.ts` (`alt` y `deed.en`).
   - [x] Crear `/en/`, `/en/2027/`, `/en/guide/`, `/en/carnaval-2027.ics`, `/en/mapa/recorridos.geojson` y enlace de Google Calendar en inglés.
3. **Fase 3 — La fiesta, historia y ediciones (`/en/the-party/`, `/en/history/`, `/en/editions/`):**
   - [x] Traducir datos en `carnaval.ts` y `ediciones.json` (respetando `content.config.ts`).
   - [x] Crear `/en/the-party/`, `/en/history/`, `/en/editions/` y `/en/editions/[anio]/`.
4. **Fase 4 — Barrios (`/en/neighborhoods/` y `/en/neighborhoods/[id]/`):**
   - [x] Traducir datos en `barrios.ts`, `DatosBarrio`, `ConsejosBarrio`, `InvitacionBarrio` y mensajes prellenados de WhatsApp.
   - [x] Crear `/en/neighborhoods/` y `/en/neighborhoods/[id]/`.
5. **Fase 5 — Coplas, habla, fuentes, 404 y offline (`/en/coplas/`, `/en/slang/`, `/en/sources/`, `/en/offline/`):**
   - [x] Coplas en inglés: interfaz y glosas en inglés; «Arma tu copla» y «Completa la copla» con interfaz en inglés y nota aclaratoria.
   - [x] Habla (`glosario.json`, `frases.json`): palabras en español (`lang="es"`) con glosas en inglés.
   - [x] Crear `/en/sources/`, `/en/offline/` y soporte bilingüe en `404.astro` (detectando `/en/`).
6. **Fase 6 — Sin conexión y revisión final:**
   - [x] Actualizar `integraciones/sin-conexion/trabajador.js` (fallback `/en/offline/` para rutas `/en/` y recarga de `/en/` al actualizar SW).
   - [x] Revisar tamaño del precache, ampliar `tests/sin-conexion.test.mjs` con páginas en inglés y correr `pnpm test:offline`.
   - [x] Revisión final en escritorio y teléfono: sin texto en español suelto, enlaces internos consistentes y `pnpm build` sin errores.

### Instrucciones históricas de la migración al inglés

> Estás trabajando en el sitio del Carnaval de Cajamarca (Astro, repositorio `tefosc/carnavaloco`, rama `main`). Lee `README.md` y `PLAN.md` (sobre todo «Para empezar» y «Versión en inglés») antes de tocar nada, y corre `pnpm install` y `npx skills install`.
>
> **Tarea:** hacer una versión en inglés de la web, en `/en/`, con un botón «ES | EN» para cambiar de idioma. Sigue las «Decisiones ya tomadas» y las «Fases» de PLAN.md, en orden. Haz una fase por vez: al terminar cada una, deja `pnpm build` sin errores, marca las casillas de PLAN.md y detente para que revisemos antes de seguir.
>
> **Reglas:**
> - Trabaja en una rama nueva (`ingles`), no en `main`. No hagas commit ni push sin que te lo pidan.
> - No traduzcas las coplas ni las palabras del habla; sí sus glosas. Nombres propios con `translate="no"`; palabras en español dentro del inglés con `lang="es"`.
> - Todo texto nuevo, incluido el que escribe JavaScript en el navegador, sale del diccionario de idiomas; no escribas textos sueltos en los componentes.
> - Mantén el estilo visual (afiche chicha) y los principios de accesibilidad que ya hay: foco visible, etiquetas en los campos, `prefers-reduced-motion`, objetivos táctiles de 44 px o más.
> - Cada dato de la guía conserva su fuente y su aviso «Verifícalo». No agregues datos nuevos ni cambies cifras al traducir.
> - Si algo del plan no se puede hacer o hay que decidir (ver «Cosas por decidir»), anótalo en PLAN.md y pregunta; no lo adivines.
> - Antes de usar una API de Astro (i18n, rutas dinámicas), consulta la documentación actual con `npx ctx7@latest` (ver la skill `context7-cli`).
>
> **Al terminar cada fase:** resume qué cambió, qué quedó sin traducir y qué hay que revisar a mano.

---

## Mi Carnaval · perfiles y credenciales 2027

1. «Crear mi perfil» abre el formulario desde la portada en español e inglés. Se elige un nombre o alias y, opcionalmente, un barrio con vista previa de su estampa. La fecha de ingreso se registra al guardar. En las siguientes visitas, «Abrir mi perfil» lleva a la colección de ese navegador.
2. La edición 2027 muestra dos espacios fijos, uno general y uno barrial. Se puede crear cualquiera primero. La primera credencial cambia la invitación por el mensaje de participación. El editor propone el barrio del perfil. El perfil, el directorio, las fichas y las credenciales comparten 26 estampas ilustradas. La sección de fuentes explica el motivo elegido para cada barrio. Cambiar el barrio del perfil conserva las credenciales ya emitidas.
3. Revisar las dos piezas en el perfil, volver a editar sus diseños y descargar la versión de historias de 1080 × 1920. El historial cuenta la edición 2027 una vez y muestra cuántas piezas tiene. Compras empieza vacío.
4. Escanear el QR o pulsar «Ver QR». La ficha se abre directamente en /credencial/. El QR del pase y el QR descargable llevan a esa misma ficha. El navegador emisor firma los datos con ECDSA P-256 y otro navegador puede comprobar su integridad sin consultar una base de datos. Los enlaces antiguos se identifican como «Credencial sin firma». La acreditación de identidad y la emisión oficial siguen pendientes.
5. Tras la primera carga, el perfil y la colección se pueden abrir sin conexión. Quien escanea una credencial accede a su ficha pública. Borrar los datos del navegador elimina la colección local.

Una fase posterior podrá incorporar cuentas, emisión con tiraje controlado y consulta de autenticidad en el servidor. Las compras y los canjes se diseñarán cuando exista una oferta real.

## Anuncios

Para que la web se sostenga. Hay dos caminos, y se pueden combinar:

- **Auspiciadores locales**: hoteles, restaurantes, empresas de transporte, tiendas de disfraces o de máscaras. Se arregla directo con ellos y se muestran como afiches en el estilo de la web, sin rastreo de visitantes. Es lo que mejor encaja con el diseño y con la gente que entra a la página.
- **Red de anuncios** (por ejemplo, Google AdSense): pone los anuncios sola, pero se ven genéricos y cargan scripts de terceros.

Antes de poner anuncios:

- [ ] **Dominio propio** (ver «Ya», arriba). Las redes de anuncios piden que el sitio esté en un dominio que uno controla, y `*.vercel.app` no lo es.
- [ ] **Política de privacidad**: una página que diga qué datos se recogen. Hace falta sobre todo con anuncios que rastrean (cookies), y en el Perú rige la Ley 29733 de Protección de Datos Personales. Si los anuncios son personalizados, también un aviso para aceptar o rechazar cookies.
- [ ] **Archivo `ads.txt`** en la raíz, si se usa una red de anuncios (lo pide la red; va en `public/`).
- [ ] **Lugares donde poner los anuncios** sin romper la página:
  - Entre secciones, no en medio del texto.
  - En `/2027/` y en la guía para visitantes, que es donde entra la gente que viaja.
  - Nunca dentro de «Arma tu copla» ni en la imagen que se descarga.
- [ ] **Reservar el espacio de cada anuncio** con un alto fijo, para que la página no salte cuando carga.
- [ ] **Marcarlos como «Publicidad»** o «Auspicia», para que no se confundan con el contenido.
- [ ] **Sin conexión**: los anuncios no se guardan en el teléfono. El service worker deja pasar lo de otros dominios, así que sin señal su espacio queda vacío. Hay que decidir si se esconde o se muestra un afiche del auspiciador guardado con la página.
- [ ] **Medir**: con Vercel Analytics se puede ver cuánta gente pasa por cada página antes de ofrecer espacios a auspiciadores.

---

## Otras ideas, sin fecha

- [ ] **Más coplas tradicionales con fuente.** Hoy hay 4 tradicionales y 14 escritas para el sitio. Las dos páginas de coplas de carnavalcajamarca.com son solo videos, sin versos escritos. Hay que buscar en cancioneros, notas de prensa o grabaciones con transcripción.
- [x] **Compartir una copla del cancionero.** Cada letra tiene un enlace propio. La opción de compartir incluye los versos con su bis y el enlace.
- [x] **Versión en inglés** disponible. La revisión editorial se detalla en «Versión en inglés».
- [ ] **Más fotos** con licencia libre, sobre todo de comparsas, del corso y de la yunza. La galería de carnavalcajamarca.com no sirve: son 4 entradas de 2021 («Rostros del Carnaval» 2018 a 2020 y el centro histórico), sin crédito ni licencia, en un sitio con todos los derechos reservados. No se pueden reutilizar.
- [ ] **Noticias del carnaval.** Ese sitio tiene una sección de noticias, pero solo dos son de 2027 (el Gran Corso por la Vía de Evitamiento, ya en el mapa, y la serenata). El resto es de 2023 a 2026; lo útil (más del 90 % de los hoteles reservados en 2023) ya está en la web. Para novedades de 2027 conviene seguir la Municipalidad Provincial de Cajamarca y Andina.

## Cosas a tener en cuenta

- **El contador de sílabas es aproximado.** Acierta en las 18 coplas del sitio, pero un verso raro puede salir con una de más o de menos. Por eso la web dice «unas ocho sílabas».
- **carnavalcajamarca.com es un sitio privado** con derechos reservados. Se usaron sus datos (no su texto) y está citado en fuentes. Lo que solo decía ese sitio se verificó aparte, como la Ley 27667.
- **Para ver un día del carnaval antes de tiempo**, agrega `?fecha=AAAA-MM-DD` a la dirección.
