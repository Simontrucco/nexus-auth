import { createClient } from '@supabase/supabase-js';

const direccion = import.meta.env.VITE_SUPABASE_URL?.trim();
const clavePublica = import.meta.env.VITE_SUPABASE_CLAVE_PUBLICA?.trim();

if (!direccion || !clavePublica) {
  throw new Error('La configuración de Supabase está incompleta.');
}

const url = new URL(direccion);

if (
  url.protocol !== 'https:' ||
  !url.hostname.endsWith('.supabase.co') ||
  url.pathname !== '/' ||
  url.search ||
  url.hash
) {
  throw new Error('La URL del proyecto Supabase no es válida.');
}

if (!clavePublica.startsWith('sb_publishable_')) {
  throw new Error('La clave de Supabase debe ser pública.');
}

export const supabase = createClient(url.origin, clavePublica, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    flowType: 'pkce',
  },
});