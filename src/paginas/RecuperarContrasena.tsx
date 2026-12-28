import { useRef, useState } from 'react';
import type { FormEvent } from 'react';

import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
} from 'lucide-react';

import { z } from 'zod';

import EstructuraAutenticacion from '../estructuras/EstructuraAutenticacion';
import PanelAutenticacion from '../componentes/interfaz/PanelAutenticacion';

import {
  solicitarRecuperacion,
  actualizarContrasena,
} from '../modulos/autenticacion/servicios/recuperacion';

import {
  cerrarSesion,
  traducirError,
} from '../modulos/autenticacion/servicios/autenticacion';

import '../modulos/autenticacion/componentes/FormularioAutenticacion.css';
import './RecuperarContrasena.css';

type Propiedades = {
  modo: 'solicitud' | 'actualizacion';
  volver: () => void;
};

const esquemaCorreo = z
  .string()
  .trim()
  .email('Ingresá un correo electrónico válido.')
  .max(254);

const esquemaContrasena = z
  .string()
  .min(12, 'Utilizá al menos 12 caracteres.')
  .max(128, 'La contraseña es demasiado larga.');

export default function RecuperarContrasena({
  modo,
  volver,
}: Propiedades) {
  const [correo, establecerCorreo] = useState('');
  const [contrasena, establecerContrasena] = useState('');
  const [confirmacion, establecerConfirmacion] = useState('');
  const [visible, establecerVisible] = useState(false);
  const [cargando, establecerCargando] = useState(false);
  const [completado, establecerCompletado] = useState(false);
  const [error, establecerError] = useState('');
  const [mensaje, establecerMensaje] = useState('');

  const solicitudActiva = useRef(false);

  const esActualizacion = modo === 'actualizacion';

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (solicitudActiva.current || completado) return;

    establecerError('');
    establecerMensaje('');

    if (esActualizacion) {
      const resultado = esquemaContrasena.safeParse(contrasena);

      if (!resultado.success) {
        establecerError(
          resultado.error.issues[0]?.message ??
            'Revisá la contraseña.'
        );

        return;
      }

      if (contrasena !== confirmacion) {
        establecerError('Las contraseñas no coinciden.');
        return;
      }
    } else {
      const resultado = esquemaCorreo.safeParse(correo);

      if (!resultado.success) {
        establecerError('Ingresá un correo electrónico válido.');
        return;
      }
    }

    solicitudActiva.current = true;
    establecerCargando(true);

    try {
      const respuesta = esActualizacion
        ? await actualizarContrasena(contrasena)
        : await solicitarRecuperacion(correo.trim());

      if (respuesta.error) {
        establecerError(
          traducirError(respuesta.error.code)
        );

        return;
      }

      establecerCompletado(true);

      if (esActualizacion) {
        establecerContrasena('');
        establecerConfirmacion('');

        establecerMensaje(
          'Tu contraseña se actualizó correctamente.'
        );
      } else {
        establecerMensaje(
          'Si existe una cuenta asociada a ese correo, recibirás un enlace de recuperación.'
        );
      }
    } catch {
      establecerError(
        'No se pudo conectar con el servicio. Intentá nuevamente.'
      );
    } finally {
      solicitudActiva.current = false;
      establecerCargando(false);
    }
  }

  async function regresar() {
    if (solicitudActiva.current) return;

    if (!esActualizacion) {
      volver();
      return;
    }

    solicitudActiva.current = true;
    establecerCargando(true);
    establecerError('');

    try {
      const respuesta = await cerrarSesion();

      if (respuesta.error) {
        establecerError('No se pudo cerrar la sesión.');
        return;
      }

      volver();
    } catch {
      establecerError('No se pudo conectar con el servicio.');
    } finally {
      solicitudActiva.current = false;
      establecerCargando(false);
    }
  }

  return (
    <EstructuraAutenticacion>
      <PanelAutenticacion
        titulo={
          esActualizacion
            ? 'Nueva contraseña.'
            : 'Recuperá tu acceso.'
        }
        descripcion={
          esActualizacion
            ? 'Establecé una nueva contraseña para tu cuenta.'
            : 'Ingresá tu correo para recuperar tu identidad.'
        }
      >
        <form
          className="formulario-autenticacion"
          onSubmit={enviar}
          aria-busy={cargando}
          noValidate
        >
          {!completado && (
            <>
              {!esActualizacion ? (
                <div className="campo-autenticacion">
                  <label htmlFor="correo-recuperacion">
                    Correo electrónico
                  </label>

                  <div className="entrada-autenticacion">
                    <Mail size={18} aria-hidden="true" />

                    <input
                      id="correo-recuperacion"
                      name="correo"
                      type="email"
                      autoComplete="email"
                      placeholder="nombre@correo.com"
                      maxLength={254}
                      value={correo}
                      disabled={cargando}
                      onChange={(evento) =>
                        establecerCorreo(evento.target.value)
                      }
                      required
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="campo-autenticacion">
                    <label htmlFor="nueva-contrasena">
                      Nueva contraseña
                    </label>

                    <div className="entrada-autenticacion">
                      <LockKeyhole
                        size={18}
                        aria-hidden="true"
                      />

                      <input
                        id="nueva-contrasena"
                        name="nueva-contrasena"
                        type={visible ? 'text' : 'password'}
                        autoComplete="new-password"
                        placeholder="Mínimo 12 caracteres"
                        maxLength={128}
                        value={contrasena}
                        disabled={cargando}
                        onChange={(evento) =>
                          establecerContrasena(evento.target.value)
                        }
                        required
                      />

                      <button
                        type="button"
                        className="boton-visibilidad"
                        disabled={cargando}
                        aria-pressed={visible}
                        aria-label={
                          visible
                            ? 'Ocultar contraseñas'
                            : 'Mostrar contraseñas'
                        }
                        onClick={() =>
                          establecerVisible(!visible)
                        }
                      >
                        {visible ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="campo-autenticacion">
                    <label htmlFor="confirmar-contrasena">
                      Confirmar contraseña
                    </label>

                    <div className="entrada-autenticacion">
                      <LockKeyhole
                        size={18}
                        aria-hidden="true"
                      />

                      <input
                        id="confirmar-contrasena"
                        name="confirmar-contrasena"
                        type={visible ? 'text' : 'password'}
                        autoComplete="new-password"
                        placeholder="Repetí tu contraseña"
                        maxLength={128}
                        value={confirmacion}
                        disabled={cargando}
                        onChange={(evento) =>
                          establecerConfirmacion(evento.target.value)
                        }
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              <button
                className="boton-autenticacion"
                type="submit"
                disabled={cargando}
              >
                <span>
                  {cargando
                    ? 'Procesando...'
                    : esActualizacion
                      ? 'Actualizar contraseña'
                      : 'Enviar enlace'}
                </span>

                {cargando ? (
                  <LoaderCircle
                    className="indicador-carga"
                    size={19}
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    size={19}
                    aria-hidden="true"
                  />
                )}
              </button>
            </>
          )}

          {error && (
            <div
              className="aviso-autenticacion aviso-error"
              role="alert"
            >
              {error}
            </div>
          )}

          {mensaje && (
            <div
              className="aviso-autenticacion aviso-exito"
              role="status"
            >
              {mensaje}
            </div>
          )}

          <button
            type="button"
            className="boton-regresar"
            disabled={cargando}
            onClick={regresar}
          >
            <ArrowLeft size={16} aria-hidden="true" />

            {esActualizacion && !completado
              ? 'Cancelar recuperación'
              : 'Volver al inicio de sesión'}
          </button>
        </form>
      </PanelAutenticacion>
    </EstructuraAutenticacion>
  );
}