import { useState } from 'react';

import EstructuraAutenticacion from '../estructuras/EstructuraAutenticacion';
import PanelAutenticacion from '../componentes/interfaz/PanelAutenticacion';

import FormularioAutenticacion from '../modulos/autenticacion/componentes/FormularioAutenticacion';

import './RecuperarContrasena.css';

type Propiedades = {
  recuperar: () => void;
};

export default function InicioSesion({
  recuperar,
}: Propiedades) {
  const [modo, establecerModo] = useState<
    'ingreso' | 'registro'
  >('ingreso');

  const esRegistro = modo === 'registro';

  function cambiarModo() {
    establecerModo((actual) =>
      actual === 'ingreso'
        ? 'registro'
        : 'ingreso'
    );
  }

  return (
    <EstructuraAutenticacion>
      <PanelAutenticacion
        titulo={
          esRegistro
            ? 'Creá tu identidad.'
            : 'Bienvenido.'
        }
        descripcion={
          esRegistro
            ? 'Creá tu cuenta para acceder a Nexus.'
            : 'Ingresá tus credenciales para continuar.'
        }
      >
        <FormularioAutenticacion
          modo={modo}
          cambiarModo={cambiarModo}
        />

        {!esRegistro && (
          <div className="enlace-recuperacion">
            <button
              type="button"
              onClick={recuperar}
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>
        )}
      </PanelAutenticacion>
    </EstructuraAutenticacion>
  );
}