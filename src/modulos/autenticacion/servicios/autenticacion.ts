import { supabase } from '../../../bibliotecas/supabase';

export async function iniciarSesion(
  correo: string,
  contrasena: string
) {
  return supabase.auth.signInWithPassword({
    email: correo,
    password: contrasena,
  });
}

export async function registrarUsuario(
  correo: string,
  contrasena: string
) {
  return supabase.auth.signUp({
    email: correo,
    password: contrasena,
  });
}

export async function cerrarSesion() {
  return supabase.auth.signOut();
}

export function traducirError(codigo?: string): string {
  switch (codigo) {
    case 'invalid_credentials':
      return 'El correo o la contraseña son incorrectos.';

    case 'email_not_confirmed':
      return 'Confirmá tu correo electrónico antes de iniciar sesión.';

    case 'user_already_exists':
      return 'No se pudo completar el registro con este correo.';

    case 'weak_password':
      return 'La contraseña no cumple los requisitos de seguridad.';

    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit':
      return 'Demasiados intentos. Esperá unos minutos.';

    case 'signup_disabled':
      return 'El registro de usuarios no está disponible.';

    case 'email_address_invalid':
      return 'Ingresá un correo electrónico válido.';

    default:
      return 'No se pudo completar la operación. Intentá nuevamente.';
  }
}