# ADR 0006 — Poppins recortada en lugar de Iosevka

- **Estado:** Aceptada
- **Fecha:** 2026-12-07

## Contexto

El sitio adopta la identidad de la tarjeta de presentación de Jorge: azul marino (`#16202e`) y blanco, títulos gruesos en mayúsculas y el logo del personaje. La tarjeta usa una sin serifa geométrica gruesa; Iosevka, monoespaciada, no calza con esa identidad.

## Decisión

La tipografía pasa a **Poppins** (OFL), pesos 400, 700 y 900. Se mantiene el mecanismo de la ADR 0003: `scripts/subset-fonts.sh` recorta la fuente con `pyftsubset` desde `@fontsource/poppins` y el resultado se versiona en `src/assets/fonts/`. `Base.astro` precarga los pesos 400 y 900.

## Motivos

- Poppins es la fuente libre más cercana a la letra de la tarjeta; las letras del texto de la tarjeta están convertidas a trazos, así que la fuente original no se puede leer del archivo.
- Cada peso recortado pesa unos 7 KB, menos que los 23 KB de Iosevka.

## Consecuencias

- Poppins no trae la flecha `→`: se dibuja con la fuente de respaldo.
- Un carácter fuera del rango se agrega a `UNICODES` en el script y se vuelve a ejecutar, igual que antes.
- `@fontsource/iosevka` sale de las dependencias.
