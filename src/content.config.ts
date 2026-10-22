import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { techIcons } from './icons/tech';
import type { TechIcon } from './icons/tech';

/**
 * Contenido separado del código: editas tu portafolio como notas.
 * Un archivo por idioma, en subcarpetas `es/` y `en/`.
 */

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    estado: z.enum(['idea', 'diseno', 'desarrollo', 'publicado']),
    nota: z.string().optional(), // ej. "meta 28 oct"
    descripcion: z.string(),
    stack: z.array(z.string()).default([]),
    enlace: z.string().url().optional(),
    repo: z.string().url().optional(),
    orden: z.number().default(99),
  }),
});

const trayectoria = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trayectoria' }),
  schema: z.object({
    cargo: z.string(),
    periodo: z.string(),
    desde: z.number(), // para ordenar
    descripcion: z.string(),
    capas: z.array(z.string()).default([]),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/skills' }),
  schema: z.object({
    nombre: z.string(),
    categoria: z.string(),
    icono: z.enum(Object.keys(techIcons) as [TechIcon, ...TechIcon[]]),
    evidencia: z.array(z.string()).default([]),
    // Meta en texto, "hacia dónde voy" (P-18, Reunión 010): sin escala numérica.
    meta: z.string().optional(),
    orden: z.number().default(99),
  }),
});

export const collections = { proyectos, trayectoria, skills };
