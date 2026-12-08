# Portafolio — Contexto para Claude Code

## ¿Qué es este proyecto?

Landing page de portafolio personal de Jorge Retamal. Su objetivo doble:

1. **Conseguir clientes freelance.** Esa es la audiencia principal, no reclutadores. Desde el 7 dic 2026 la sección Servicios ofrece **cuatro servicios para casas y negocios**, escritos en lenguaje simple: seguridad y domótica, computadores y celulares, ayuda con la tecnología, y páginas web y aplicaciones a medida. Desde el 8 dic 2026 la portada (`/es/`, `/en/`) es de servicios: hero con el logo gigante, Servicios, Cómo trabajo, Precios, Sobre mí y Contacto por **WhatsApp** (+56 9 4558 1138). Skills, proyectos y trayectoria pasaron al **perfil de desarrollador** (`/es/dev/`, `/en/dev/`), que sigue usando correo. Diseño de referencia: el canvas https://claude.ai/artifact/W2iXSXHRYshAewaRMkj1UL (escritorio y celular). **Falta registrar estos cambios (servicios, precios, WhatsApp y la página nueva) en una reunión.**
2. **Servir de guía propia** sobre los proyectos y skills que tiene y los que quiere mejorar.

El relato central es una carrera de **14 años en una sola empresa (Zweicom, 2012–2026)**, contada como capas de responsabilidad que se suman —soporte, QA, DevOps, desarrollo— y no como empleos sueltos.

**Stack:** Astro + Vercel, sitio estático, bilingüe ES/EN.
**Referencia de estructura:** https://pasho.dev/ (página lineal, sin menú, fondo oscuro).
**Contacto:** WhatsApp (`wa.me`) en la portada y correo (`mailto:`) en el perfil de desarrollador. El número está en `src/site.ts`. No hay formulario ni backend, y el MVP no los lleva.

---

## Dónde viven las decisiones

Las actas de reunión están en la bóveda de Obsidian, **fuera de este repositorio**:

`~/Library/Mobile Documents/iCloud~md~obsidian/Documents/JJ - Developer/0002 EL YO CREADOR/DEV PERSONAL/Portafolio/01 Análisis de Requisitos/Reuniones`

- **Reunión 001** — visión, audiencia, idioma, cómo contar la trayectoria.
- **Reunión 002** — alcance: proyectos públicos, Zweicom descriptivo, Astro + Vercel, meta ≈ 24 oct 2026.
- **Reunión 003** — sistema visual: tema Andrómeda e Iosevka.
- **Reunión 004** — backlog (P-01 … P-12), plan de 2 sprints, riesgos.
- **Reunión 005** — cierre del Sprint 1.
- **Reunión 006** — barra de avance de proyectos (P-13): milestone de GitHub por proyecto, calculado al compilar (ADR 0002).
- **Reunión 007** — planificación del Sprint 2: alcance, prioridad y orden de recorte, texto aprobado del servicio y bajada de la trayectoria.
- **Reunión 008** — cierre del Sprint 2 (MVP completo) y alcance del Sprint 3 de pulido.
- **Reunión 009** — cierre del Sprint 3 y alcance del Sprint 4 de contenido (niveles de skills y capturas).
- **Reunión 010** — avance por todos los milestones de cada repositorio (ADR 0005) y metas de skills en texto en vez de niveles.
- **Reunión 011** — foto en el hero (P-21), nueva estructura de la página según una referencia (P-22) y botón "Descargar CV" (P-23).

Las decisiones técnicas (arquitectura, herramientas) se registran como ADR en `doc/ADRs/`, dentro del repositorio.

El proyecto se lleva con **Agile**: cada tanda de trabajo se decide en una reunión y queda registrada ahí. Si tomas una decisión de producto nueva, pide que se registre; no la entierres en el código.

---

## Reglas del proyecto

**El contenido no se escribe en los componentes.** Un proyecto, una etapa de la trayectoria o una skill se agregan creando un `.md` en `src/content/`. Un texto de interfaz se agrega a `src/i18n/es.json`. Si estás por escribir una cadena en español dentro de un `.astro`, va en el JSON: de lo contrario el inglés queda sin traducir.

**Las secciones se declaran una sola vez.** Cada página (`src/pages/[lang]/index.astro`, la portada de servicios, y `src/pages/[lang]/dev.astro`, el perfil de desarrollador; cada una sirve a los dos idiomas) tiene un arreglo `sections` que alimenta la navegación, y en el perfil también numera los encabezados. Agregar una sección significa agregarla ahí; así nunca hay anclas muertas ni saltos de numeración.

**Nada confidencial de Zweicom.** Es una empresa privada. La trayectoria se cuenta por tipo de problema resuelto y tecnología usada, sin nombres de sistemas internos, clientes ni capturas.

**Sin texto de relleno.** Lo que falta se deja como marcador visible (`[texto del servicio]`), nunca lorem ipsum ni datos inventados.

**Accesibilidad como parte del trabajo, no como revisión posterior:** elementos reales (`<a>`, `<button>`), contraste ≥ 4.5:1, áreas táctiles ≥ 44px, sin desborde horizontal a 375px.

**`z` se importa desde `astro/zod`**, no desde `astro:content` (quedó obsoleto en Astro 7).

---

## Sistema visual

Identidad de la **tarjeta de presentación** ("Jorge Tech lo resuelve"): dos colores, azul marino (`#16202e`) y blanco, títulos gruesos en mayúsculas y el logo del personaje. Reemplaza al tema Andrómeda de la Reunión 003; **falta registrar el cambio en una reunión**.

Tipografía **Poppins** (OFL), pesos 400, 700 y 900. Va recortada a los caracteres que usa el sitio (ADR 0006): si el contenido suma un carácter nuevo, se agrega en `scripts/subset-fonts.sh` y se vuelve a ejecutar. Los tokens de color están en `src/styles/global.css`.

**Logo:** `src/assets/images/logo.png`, extraído del PDF de la tarjeta, con fondo transparente. Va en el encabezado, el favicon (`public/favicon.png`) y la imagen para redes.

**Imagen para compartir en redes** (`og:image`): `public/og/es.png` y `public/og/en.png`, de 1200×630, con la marca, el antetítulo, el título del hero y el logo. Si cambian esos textos, se regeneran con `node scripts/og-images.mjs` (requiere Google Chrome).

**Íconos:** los de tecnologías y redes están en `src/icons/tech.ts`, copiados de Simple Icons (CC0) para no sumar una dependencia, y se dibujan con `TechIcon.astro` en el color del texto. Un ícono nuevo se agrega ahí. Las skills eligen el suyo con el campo `icono`.

**Foto:** `src/assets/images/jorge.png`, recortada a 900×900 con fondo transparente; Astro la sirve en webp. En el hero del perfil va sobre un disco blanco con doble aro, como la insignia; en Sobre mí de la portada, en un círculo con aro blanco sobre fondo morado (`#5a519e`, elegido en el canvas).

---

## Idiomas

`astro.config.mjs` declara `es` (por defecto) y `en`, ambos con prefijo de ruta. La raíz redirige a `/es/`: en Vercel vía `vercel.json`, y con `src/pages/index.astro` como respaldo local.

**Los dos idiomas usan las mismas páginas**: `src/pages/[lang]/index.astro` genera `/es/` y `/en/`, y `src/pages/[lang]/dev.astro` genera `/es/dev/` y `/en/dev/`. Los textos de interfaz están en `src/i18n/es.json` y `src/i18n/en.json`, que deben tener las mismas claves (`pnpm check` falla si falta una). El contenido se duplica en carpetas `es/` y `en/` de cada colección. **Todo cambio de texto se hace en los dos idiomas.**

---

## Estado actual

**Sprint 1 cerrado** (P-01 a P-05 y P-07): proyecto, tipografía y tokens, layout, hero, sección Ahora y Trayectoria. Compila sin errores.

**Sprint 2 cerrado** (22 de 22 pts, Reunión 008): servicio y contacto, responsive, SEO y rendimiento (Lighthouse 100), barra de avance, Skills y versión en inglés. **El MVP está completo.**

**Sprint 3 cerrado** (5 de 5 pts, Reunión 009): asunto del correo en el pie, imagen para compartir en redes, enlaces de GitHub y LinkedIn, y el nombre de la app de finanzas (**Mirach**).

**Sprint 4 en curso: contenido** (15 al 28 oct, 8 pts, Reuniones 009 y 010). Excepción explícita a la regla del post-MVP:

1. **P-20** Avance por todos los milestones de cada repositorio (Reunión 010, ADR 0005). Hecho en código; las barras aparecen cuando los repos tengan milestones con issues.
2. **P-18** Metas de skills **en texto, sin escala numérica** (Reunión 010): una línea "hacia dónde voy" por skill, en los dos idiomas. El campo opcional `meta` ya existe (P-22) y se muestra en la tarjeta del área; falta que Jorge escriba las metas.
3. **P-19** Capturas de proyectos: una imagen opcional por proyecto, optimizada y con texto alternativo en los dos idiomas. Depende de que Jorge entregue las capturas; un proyecto sin captura se publica sin imagen.

**Agregado en la Reunión 011** (alcance nuevo; el sprint se decide en el cierre):

- **P-21** Foto en el hero. PR #20.
- **P-22** Nueva estructura: Sobre mí con cifras reales, Tecnologías que domino (áreas con evidencia, sin barras), proyectos numerados, Servicio, Trayectoria en tarjetas y Contacto. Sin cifras ni testimonios inventados.
- **P-23** Botón "Descargar CV", secundario en el hero. Espera los PDF en español e inglés.

**Configuración pendiente de P-13** (solo Jorge): `GH_PROGRESS_TOKEN` en Vercel, `VERCEL_DEPLOY_HOOK` en GitHub, y milestones con issues en los repos de Acrux y Mirach (el `repo` ya está cargado). Ver Despliegue.

**Post-MVP:** P-12 (dominio propio), notas o blog.

---

## Despliegue

Cada merge a `main` despliega a producción en Vercel. El detalle (URL, preset de framework, secretos de la barra de avance, pnpm) está en la skill `.claude/skills/deploy/SKILL.md`.

---

## Antes de cerrar un cambio

Antes de dar por terminado un cambio: `pnpm build`, `pnpm check` y `pnpm test` sin errores (ADR 0004).
