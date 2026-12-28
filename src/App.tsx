import { useState } from 'react';

import InicioSesion from './paginas/InicioSesion';
import PanelUsuario from './paginas/PanelUsuario';
import RecuperarContrasena from './paginas/RecuperarContrasena';

import EstructuraAutenticacion from './estructuras/EstructuraAutenticacion';
import PanelAutenticacion from './componentes/interfaz/PanelAutenticacion';

import { useSesion } from './modulos/autenticacion/hooks/useSesion';

export default function App() {
  const {
    sesion,
    recuperando,
    inicializado,
    finalizarRecuperacion,
  } = useSesion();

  const [solicitando, establecerSolicitando] =
    useState(false);

  const [enlaceRecuperacion, establecerEnlaceRecuperacion] =
    useState(() => {
      const parametros = new URLSearchParams(
        window.location.search
      );

      return parametros.get('modo') === 'recuperacion';
    });

  function volver() {
    establecerSolicitando(false);
    establecerEnlaceRecuperacion(false);

    finalizarRecuperacion();

    window.history.replaceState(
      null,
      '',
      window.location.pathname
    );
  }

  if (recuperando && sesion) {
    return (
      <RecuperarContrasena
        key="actualizacion"
        modo="actualizacion"
        volver={volver}
      />
    );
  }

  if (enlaceRecuperacion && !inicializado) {
    return (
      <EstructuraAutenticacion>
        <PanelAutenticacion
          titulo="Recuperando acceso."
          descripcion="Comprobando el enlace de recuperación."
        >
          <p role="status">
            Verificando identidad...
          </p>

          <button
            type="button"
            className="boton-regresar"
            onClick={volver}
          >
            Cancelar
          </button>
        </PanelAutenticacion>
      </EstructuraAutenticacion>
    );
  }

  if (enlaceRecuperacion) {
    return (
      <EstructuraAutenticacion>
        <PanelAutenticacion
          titulo="Enlace no disponible."
          descripcion="El enlace pudo haber expirado o no se pudo verificar."
        >
          <div className="formulario-autenticacion">
            <button
              type="button"
              className="boton-autenticacion"
              onClick={() => {
                volver();
                establecerSolicitando(true);
              }}
            >
              Solicitar otro enlace
            </button>

            <button
              type="button"
              className="boton-regresar"
              onClick={volver}
            >
              Volver
            </button>
          </div>
        </PanelAutenticacion>
      </EstructuraAutenticacion>
    );
  }

  if (solicitando) {
    return (
      <RecuperarContrasena
        key="solicitud"
        modo="solicitud"
        volver={volver}
      />
    );
  }

  if (sesion) {
    return <PanelUsuario usuario={sesion.user} />;
  }

  return (
    <InicioSesion
      recuperar={() => establecerSolicitando(true)}
    />
  );
}