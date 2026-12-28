import { z } from 'zod';

const correo = z
  .string()
  .trim()
  .email('Ingresá un correo electrónico válido.')
  .max(254, 'El correo electrónico es demasiado largo.');

export const esquemaInicioSesion = z.object({
  correo,
  contrasena: z
    .string()
    .min(1, 'Ingresá tu contraseña.')
    .max(128, 'La contraseña es demasiado larga.'),
});

export const esquemaRegistro = z.object({
  correo,
  contrasena: z
    .string()
    .min(12, 'Utilizá al menos 12 caracteres.')
    .max(128, 'Utilizá como máximo 128 caracteres.'),
});

export type Credenciales = z.infer<typeof esquemaInicioSesion>;