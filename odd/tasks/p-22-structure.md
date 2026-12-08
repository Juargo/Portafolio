# P-22 — Nueva estructura de la página

Objetivo: acercar la página a la estructura de la referencia "CodeCraft", manteniendo Iosevka y el tema Andrómeda (Reunión 011). Rama `feat/p-22-structure`, apilada sobre `feat/p-21-hero-photo` (PR #20). Entrega: `single-pr`. Runner: Vitest (`pnpm test`); además `pnpm build` y `pnpm check` (ADR 0004).

## Specs

Mapa aprobado por Jorge (Reunión 011), citado tal cual:

- **S1** "**Hero:** se queda como está y suma abajo una fila de íconos con el título "Tecnologías con las que trabajo"."
- **S2** "**Sobre mí con cifras reales:** un texto corto a la izquierda y, a la derecha, 4 tarjetas como "14 años de experiencia", "3 proyectos propios", "4 capas: soporte, QA, DevOps, desarrollo" y "1 servicio: full stack"."
- **S3** "**Tecnologías que domino:** una grilla de ícono más nombre en 3 columnas, sin barras ni porcentajes. Reemplaza a la sección Skills actual." Con la opción elegida: "**Áreas con evidencia (recomendado):** las 5 áreas actuales en una grilla de 3 columnas, cada una con su ícono, nombre, la evidencia en una línea y, cuando la escribas, la meta de P-18."
- **S4** "**Proyectos:** tarjetas numeradas (01, 02, 03) con espacio para la captura de P-19. Sin carrusel, porque con 3 proyectos no hace falta."
- **S5** "**Servicio** y **Trayectoria:** se mantienen, con el mismo estilo de tarjetas."
- **S6** "**Cierre:** "¿Tenés un proyecto en mente?" con el botón de correo, GitHub y LinkedIn. Sin testimonio, hasta que tengas uno real."
- **S7** Reglas del proyecto: sin cifras ni testimonios inventados; todo texto en `es.json` y `en.json`; elementos reales, contraste ≥ 4.5:1, áreas táctiles ≥ 44 px, sin desborde a 375 px.

Supuestos:
- El texto de "Sobre mí" y las etiquetas de las cifras se redactan con datos que ya están en el sitio; Jorge los aprueba en el PR.
- Los íconos de tecnologías salen de Simple Icons (CC0), copiados como SVG en el repositorio, sin dependencia nueva. La fila del hero usa las tecnologías que ya figuran en el sitio.
- El botón "Descargar CV" es P-23 y espera los PDF; no entra en P-22.
- El campo `meta` (P-18) se agrega opcional; `nivelActual` y `nivelMeta` se eliminan (Reunión 010).
- El "espacio para la captura" de S4 es la numeración y el orden de la tarjeta; la imagen la agrega P-19.

## Tasks

| ID | Specs | Ruta | Estado | Commit |
|---|---|---|---|---|
| T1 | S1, S7 | inline | hecho | 0d5781e |
| T2 | S2, S7 | inline | hecho | a74555d |
| T3 | S3, S7 | inline | hecho | 013ae7d |
| T4 | S4, S5, S6, S7 | inline | hecho | 00bf031 |
| T5 | — | inline | hecho | este commit |

- T1: íconos SVG y fila "Tecnologías con las que trabajo" en el hero.
- T2: sección "Sobre mí" con 4 cifras.
- T3: Skills pasa a "Tecnologías que domino": grilla de 3 columnas con ícono, evidencia y `meta`.
- T4: tarjetas de proyecto numeradas, estilo de tarjetas en Servicio y Trayectoria, sección de cierre y nuevo orden.
- T5: CLAUDE.md al día.

Ruta: todo inline; ninguna tarea tiene motivo de escritor delegado (sin unidades paralelas, contexto dentro del margen).

## Log

- **L1** (2026-10-22) Jorge: "Quiera hacer un cambio de estructura para que se vea similar a esta [Image #3] manteniendo las fuentes y los colores actuales. En technologies|Master sin presentar rangos de conocimiento"
- **L2** Jorge: "Quiero agregar ese botón de dowload CV" → P-23, aparte.
- **L3** Jorge aprueba el mapa: "Y de acuerdo co la reu 11". Registrado en la Reunión 011.
- **L4** Jorge elige "1" para Tecnologías: áreas con evidencia.
- **L5** Verificación: `pnpm build`, `pnpm check` (0 errores) y `pnpm test` (22) en cada tarea. Capturas a 1280 px de todas las secciones. Sin desborde horizontal a 375 px en `/es/` y `/en/` (CDP con espera de carga: scrollWidth 375). Excepción a test-first: cambios de maquetación y contenido sin lógica testeable; se verificó con build y capturas.
- **L6** Pendiente de Jorge: aprobar los textos de "Sobre mí" y "Contacto" en el PR.
