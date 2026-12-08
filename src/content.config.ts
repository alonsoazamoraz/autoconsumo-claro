import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articulos' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    categoria: z.enum([
      'fundamentos',
      'precios',
      'ayudas',
      'baterias',
      'equipos',
      'tramites',
      'vivienda',
      'mantenimiento',
    ]),
    rol: z.enum(['pilar', 'satelite']),
    fechaActualizacion: z.string(),
    autor: z.string().default('Redacción Autoconsumo Claro'),
    revisor: z.string().default('Equipo Técnico Fotovoltaico'),
    resumen: z.string(),
    faqs: z
      .array(
        z.object({
          pregunta: z.string(),
          respuesta: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { articulos };