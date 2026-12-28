
import type { ReactNode } from 'react';
import FondoInteractivo from '../componentes/efectos/FondoInteractivo';

import './EstructuraAutenticacion.css';

interface PropiedadesEstructuraAutenticacion {
  children: ReactNode;
}

export default function EstructuraAutenticacion({
  children: contenido,
}: PropiedadesEstructuraAutenticacion) {
  return (
    <div className="estructura-autenticacion">
      <FondoInteractivo />

      <header className="estructura-autenticacion__encabezado">
        <div className="marca" aria-label="Nexus">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 24V4L24 24V4"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>

          <span>NEXUS</span>
        </div>
      </header>

      <main className="estructura-autenticacion__contenido">
        {contenido}
      </main>

      <footer className="estructura-autenticacion__pie">
        <span>Nexus / Autenticación</span>
      </footer>
    </div>
  );
}
