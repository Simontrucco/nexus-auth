
import { useEffect, useState } from 'react';
import MicroSlats from './MicroSlats';

import './FondoInteractivo.css';

export default function FondoInteractivo() {
  const [pestanaVisible, establecerPestanaVisible] = useState(
    () => !document.hidden
  );

  const [movimientoReducido, establecerMovimientoReducido] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const preferencia = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    function actualizarVisibilidad() {
      establecerPestanaVisible(!document.hidden);
    }

    function actualizarPreferencia(evento: MediaQueryListEvent) {
      establecerMovimientoReducido(evento.matches);
    }

    document.addEventListener(
      'visibilitychange',
      actualizarVisibilidad
    );

    preferencia.addEventListener(
      'change',
      actualizarPreferencia
    );

    return () => {
      document.removeEventListener(
        'visibilitychange',
        actualizarVisibilidad
      );

      preferencia.removeEventListener(
        'change',
        actualizarPreferencia
      );
    };
  }, []);

  return (
    <div className="fondo-interactivo" aria-hidden="true">
      {!movimientoReducido && (
        <MicroSlats
          preset="swell"
          color="#476688"
          glintColor="#ffffff"
          backgroundColor="#120f17"
          slatWidth={10}
          slatHeight={25}
          gap={3}
          roundness={0.75}
          interactive={pestanaVisible}
          cursorStrength={1}
          cursorSize={40}
          swirl={0}
          trail={1.4}
          lean={0}
          intro
          scale={1.5}
          speed={0.6}
          direction={250}
          chop={0.55}
          stretch={0}
          glint={0.7}
          contrast={1.25}
          perspective={0.55}
          fog={0.55}
          introDuration={1.5}
          paused={!pestanaVisible}
        />
      )}

      <div className="fondo-interactivo__capa" />
    </div>
  );
}
