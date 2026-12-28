import { useRef, useState } from 'react';
import type { FormEvent } from 'react';

import {
  ArrowRight,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from 'lucide-react';

import {
  iniciarSesion,
  registrarUsuario,
  traducirError,
} from '../servicios/autenticacion';

import {
  esquemaInicioSesion,
  esquemaRegistro,
} from '../esquemas/credenciales';

import './FormularioAutenticacion.css';

type Propiedades = {
  modo: 'ingreso' | 'registro';
  cambiarModo: () => void;
};

export default function FormularioAutenticacion({
  modo,
  cambiarModo,
}: Propiedades) {
  const [correo, establecerCorreo] = useState('');
  const [contrasena, establecerContrasena] = useState('');
  const [visible, establecerVisible] = useState(false);
  const [cargando, establecerCargando] = useState(false);
  const [error, establecerError] = useState('');
  const [mensaje, establecerMensaje] = useState('');

  const solicitudActiva = useRef(false);

  const esRegistro = modo === 'registro';

  const requisitos = [
    contrasena.length >= 12,
    contrasena.length >= 16,
    /[a-z]/.test(contrasena) && /[A-Z]/.test(contrasena),
    /[0-9]/.test(contrasena) && /[^a-zA-Z0-9]/.test(contrasena),
  ];

  const nivel = requisitos.filter(Boolean).length;

  const niveles = [
    'Muy débil',
    'Básica',
    'Aceptable',
    'Buena',
    'Alta',
  ];

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (solicitudActiva.current) return;

    establecerError('');
    establecerMensaje('');

    const esquema = esRegistro
      ? esquemaRegistro
      : esquemaInicioSesion;

    const resultado = esquema.safeParse({
      correo,
      contrasena,
    });

    if (!resultado.success) {
      establecerError(
        resultado.error.issues[0]?.message ??
          'Revisá los datos ingresados.'
      );

      return;
    }

    solicitudActiva.current = true;
    establecerCargando(true);

    try {
      const respuesta = esRegistro
        ? await registrarUsuario(
            resultado.data.correo,
            resultado.data.contrasena
          )
        : await iniciarSesion(
            resultado.data.correo,
            resultado.data.contrasena
          );

      if (respuesta.error) {
        establecerError(
          traducirError(respuesta.error.code)
        );

        return;
      }

      establecerContrasena('');

      if (esRegistro && !respuesta.data.session) {
        establecerMensaje(
          'Si el registro está disponible para este correo, recibirás un enlace de confirmación.'
        );
      }
    } catch {
      establecerError(
        'No se pudo conectar con el servicio. Revisá tu conexión.'
      );
    } finally {
      solicitudActiva.current = false;
      establecerCargando(false);
    }
  }

  function alternarModo() {
    establecerError('');
    establecerMensaje('');
    establecerContrasena('');
    establecerVisible(false);
    cambiarModo();
  }

  return (
    <form
      className="formulario-autenticacion"
      onSubmit={enviar}
      aria-busy={cargando}
      noValidate
    >
      <div className="campo-autenticacion">
        <label htmlFor="correo">
          Correo electrónico
        </label>

        <div className="entrada-autenticacion">
          <Mail size={18} aria-hidden="true" />

          <input
            id="correo"
            name="correo"
            type="email"
            placeholder="nombre@correo.com"
            autoComplete="email"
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

      <div className="campo-autenticacion">
        <label htmlFor="contrasena">
          Contraseña
        </label>

        <div className="entrada-autenticacion">
          <LockKeyhole size={18} aria-hidden="true" />

          <input
            id="contrasena"
            name="contrasena"
            type={visible ? 'text' : 'password'}
            placeholder="Ingresá tu contraseña"
            autoComplete={
              esRegistro
                ? 'new-password'
                : 'current-password'
            }
            maxLength={128}
            value={contrasena}
            disabled={cargando}
            onChange={(evento) =>
              establecerContrasena(evento.target.value)
            }
            required
          />

          <button
            className="boton-visibilidad"
            type="button"
            disabled={cargando}
            aria-label={
              visible
                ? 'Ocultar contraseña'
                : 'Mostrar contraseña'
            }
            aria-pressed={visible}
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

        {esRegistro && (
          <div className="seguridad-contrasena">
            <div
              className="medidor-contrasena"
              aria-hidden="true"
            >
              {[1, 2, 3, 4].map((segmento) => (
                <span
                  key={segmento}
                  className={
                    segmento <= nivel
                      ? `segmento-activo nivel-${nivel}`
                      : ''
                  }
                />
              ))}
            </div>

            <div className="detalle-contrasena">
              <span>Mínimo 12 caracteres</span>

              {contrasena && (
                <span>
                  {niveles[nivel]}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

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
        className="boton-autenticacion"
        type="submit"
        disabled={cargando}
      >
        <span>
          {cargando
            ? 'Procesando...'
            : esRegistro
              ? 'Crear cuenta'
              : 'Iniciar sesión'}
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

      <div className="separador-autenticacion">
        <span />
        <small>NEXUS ID</small>
        <span />
      </div>

      <div className="alternativa-autenticacion">
        <span>
          {esRegistro
            ? '¿Ya tenés una cuenta?'
            : '¿Todavía no tenés una cuenta?'}
        </span>

        <button
          type="button"
          onClick={alternarModo}
          disabled={cargando}
        >
          {esRegistro
            ? 'Iniciar sesión'
            : 'Registrarme'}
        </button>
      </div>

      <div className="pie-seguridad">
        <ShieldCheck
          size={15}
          aria-hidden="true"
        />

        <span>
          Autenticación mediante Supabase
        </span>
      </div>
    </form>
  );
}