import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';

import { supabase } from '../../../bibliotecas/supabase';

export function useSesion() {
  const [sesion, establecerSesion] =
    useState<Session | null>(null);

  const [recuperando, establecerRecuperando] =
    useState(false);

  const [inicializado, establecerInicializado] =
    useState(false);

  useEffect(() => {
    let activo = true;

    const { data } = supabase.auth.onAuthStateChange(
      (evento, sesionActual) => {
        if (!activo) return;

        establecerSesion(sesionActual);
        establecerInicializado(true);

        if (evento === 'PASSWORD_RECOVERY') {
          establecerRecuperando(true);
        }

        if (evento === 'SIGNED_OUT') {
          establecerRecuperando(false);
        }
      }
    );

    return () => {
      activo = false;
      data.subscription.unsubscribe();
    };
  }, []);

  function finalizarRecuperacion() {
    establecerRecuperando(false);
  }

  return {
    sesion,
    recuperando,
    inicializado,
    finalizarRecuperacion,
  };
}