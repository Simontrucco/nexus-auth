import { useState } from 'react';
import type { User } from '@supabase/supabase-js';

import {
  Fingerprint,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

import EstructuraAutenticacion from '../estructuras/EstructuraAutenticacion';

import PanelAutenticacion from '../componentes/interfaz/PanelAutenticacion';

import { cerrarSesion } from '../modulos/autenticacion/servicios/autenticacion';

import './PanelUsuario.css';

type Propiedades = {
  usuario: User;
};

export default function PanelUsuario({
  usuario,
}: Propiedades) {
  const [cargando, establecerCargando] =
    useState(false);

  const [error, establecerError] = useState('');

  async function salir() {
    if (cargando) return;

    establecerCargando(true);
    establecerError('');

    try {
      const respuesta = await cerrarSesion();

      if (respuesta.error) {
        establecerError(
          'No se pudo cerrar la sesión.'
        );
      }
    } catch {
      establecerError(
        'No se pudo conectar con el servicio.'
      );
    } finally {
      establecerCargando(false);
    }
  }

  return (
    <EstructuraAutenticacion>
      <PanelAutenticacion
        titulo="Identidad autenticada."
        descripcion="Tu sesión de Nexus está activa."
      >
        <div className="panel-usuario">
          <div className="identidad-usuario">
            <Fingerprint
              size={36}
              strokeWidth={1.4}
              aria-hidden="true"
            />

            <div>
              <small>IDENTIDAD DIGITAL</small>
              <strong>{usuario.email}</strong>
            </div>
          </div>

          <div className="estado-usuario">
            <ShieldCheck
              size={17}
              aria-hidden="true"
            />

            <span>Sesión iniciada</span>
          </div>

          {error && (
            <div
              className="aviso-autenticacion aviso-error"
              role="alert"
            >
              {error}
            </div>
          )}

          <button
            className="boton-cerrar-sesion"
            type="button"
            disabled={cargando}
            onClick={salir}
          >
            <span>
              {cargando
                ? 'Cerrando sesión...'
                : 'Cerrar sesión'}
            </span>

            <LogOut
              size={18}
              aria-hidden="true"
            />
          </button>
        </div>
      </PanelAutenticacion>
    </EstructuraAutenticacion>
  );
}