import { defineCollection, z } from 'astro:content';

const articulos = defineCollection({
  type: 'content',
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