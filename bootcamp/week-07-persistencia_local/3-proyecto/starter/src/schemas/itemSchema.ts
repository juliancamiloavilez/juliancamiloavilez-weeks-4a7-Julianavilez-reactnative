// src/schemas/itemSchema.ts
// Schema Zod para validar el formulario de juegos arcade.

import { z } from 'zod';

export const gameSchema = z.object({
  title: z
    .string({ required_error: 'El título es requerido' })
    .min(1, 'El título no puede estar vacío')
    .max(80, 'Máximo 80 caracteres'),
  genre: z
    .string({ required_error: 'El género es requerido' })
    .min(1, 'Selecciona un género'),
  year: z.coerce
    .number({ required_error: 'El año es requerido' })
    .int('Debe ser un año válido')
    .min(1970, 'Mín. 1970')
    .max(2026, 'Máx. 2026'),
  manufacturer: z
    .string({ required_error: 'El fabricante es requerido' })
    .min(1, 'El fabricante no puede estar vacío')
    .max(60, 'Máximo 60 caracteres'),
  players: z.coerce
    .number()
    .int('Debe ser entero')
    .min(1, 'Mín. 1 jugador')
    .max(4, 'Máx. 4 jugadores'),
  description: z
    .string()
    .max(500, 'Máximo 500 caracteres')
    .optional()
    .or(z.literal('')),
});

export type GameFormData = z.infer<typeof gameSchema>;
