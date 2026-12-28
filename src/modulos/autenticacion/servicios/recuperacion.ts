import { supabase } from '../../../bibliotecas/supabase';

export async function solicitarRecuperacion(correo: string) {
  const direccion = new URL('/', window.location.origin);

  direccion.searchParams.set('modo', 'recuperacion');

  return supabase.auth.resetPasswordForEmail(correo, {
    redirectTo: direccion.toString(),
  });
}

export async function actualizarContrasena(contrasena: string) {
  return supabase.auth.updateUser({
    password: contrasena,
  });
}