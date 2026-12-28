import { useId } from 'react';
import type { ReactNode } from 'react';

import AnatomiaIdentidad from '../efectos/AnatomiaIdentidad';

import './PanelAutenticacion.css';

type Propiedades = {
  titulo: string;
  descripcion?: string;
  children: ReactNode;
};

export default function PanelAutenticacion({
  titulo,
  descripcion,
  children: contenido,
}: Propiedades) {
  const identificador = useId();

  return (
    <section
      className="panel-autenticacion"
      aria-labelledby={identificador}
    >
      <div className="panel-autenticacion__visual">
        <AnatomiaIdentidad />
      </div>

      <div className="panel-autenticacion__interfaz">
        <div
          className="panel-autenticacion__referencia"
          aria-hidden="true"
        >
          <span>01 — IDENTIDAD DIGITAL</span>

          <div className="panel-autenticacion__marcas">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        <header className="panel-autenticacion__encabezado">
          <span className="panel-autenticacion__marca">
            NEXUS
          </span>

          <h1 id={identificador}>
            {titulo}
          </h1>

          {descripcion && (
            <p>{descripcion}</p>
          )}
        </header>

        <div className="panel-autenticacion__contenido">
          {contenido}
        </div>

        <div
          className="panel-autenticacion__firma"
          aria-hidden="true"
        >
          <span>FORMA / FUNCIÓN / IDENTIDAD</span>
          <span>001</span>
        </div>
      </div>
    </section>
  );
}