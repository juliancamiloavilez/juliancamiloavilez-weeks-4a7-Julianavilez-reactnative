// src/schemas/itemSchema.ts
// Schema Zod para el formulario de juegos arcade.

import { z } from 'zod';

export const gameSchema = z.object({
  title: z
    .string()
    .min(1, 'El título es requerido')
    .max(80, 'Máx. 80 caracteres'),

  genre: z
    .string()
    .min(1, 'Selecciona un género'),

  year: z.coerce
    .number()
    .int('Debe ser un año válido')
    .min(1970, 'Mín. 1970')
    .max(2026, 'Máx. 2026'),

  manufacturer: z
    .string()
    .min(1, 'El fabricante es requerido')
    .max(60, 'Máx. 60 caracteres'),

  players: z.coerce
    .number()
    .int('Debe ser entero')
    .min(1, 'Mín. 1 jugador')
    .max(4, 'Máx. 4 jugadores'),

  description: z
    .string()
    .max(500, 'Máx. 500 caracteres')
    .optional()
    .or(z.literal('')),
});

export type GameFormData = z.infer<typeof gameSchema>;
