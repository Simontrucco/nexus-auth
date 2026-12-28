import { useId } from 'react';

const CANTIDAD_CURVAS = 64;
const CANTIDAD_PUNTOS = 120;
const CENTRO_X = 240;
const CENTRO_Y = 240;

function generarCurva(indice: number): string {
  const proporcion = indice / CANTIDAD_CURVAS;
  const puntos: string[] = [];

  for (let punto = 0; punto <= CANTIDAD_PUNTOS; punto++) {
    const angulo =
      (punto / CANTIDAD_PUNTOS) * Math.PI * 2;

    const radio =
      105 +
      Math.sin(angulo * 3 + proporcion * 5) * 27 +
      Math.cos(angulo * 5 - proporcion * 4) * 15 +
      proporcion * 24;

    const x =
      CENTRO_X +
      Math.cos(angulo) * radio * 0.92 +
      Math.sin(proporcion * Math.PI * 2) * 28;

    const y =
      CENTRO_Y +
      Math.sin(angulo) * radio * 1.28 +
      Math.cos(proporcion * Math.PI * 2) * 18;

    puntos.push(
      `${punto === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`
    );
  }

  return `${puntos.join(' ')} Z`;
}

const curvas = Array.from(
  { length: CANTIDAD_CURVAS },
  (_, indice) => ({
    identificador: indice,
    trayectoria: generarCurva(indice),
    opacidad: 0.16 + (indice / CANTIDAD_CURVAS) * 0.52,
    grosor: indice % 8 === 0 ? 1.2 : 0.65,
  })
);

export default function AnatomiaIdentidad() {
  const identificador = useId();

  const degradadoCurvas = `${identificador}-curvas`;
  const degradadoAtmosfera = `${identificador}-atmosfera`;
  const degradadoNucleo = `${identificador}-nucleo`;

  return (
    <div
      className="anatomia-identidad"
      aria-hidden="true"
    >
      <div className="anatomia-identidad__superior">
        <span>NEXUS — ESTUDIO 001</span>
        <span>ESTRUCTURA GENERATIVA</span>
      </div>

      <div className="anatomia-identidad__escultura">
        <svg
          className="anatomia-identidad__svg"
          viewBox="0 0 480 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id={degradadoCurvas}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#29485e" />
              <stop offset="28%" stopColor="#789eb8" />
              <stop offset="48%" stopColor="#e2edf5" />
              <stop offset="65%" stopColor="#9bbdd5" />
              <stop offset="85%" stopColor="#436781" />
              <stop offset="100%" stopColor="#203b50" />
            </linearGradient>

            <radialGradient id={degradadoAtmosfera}>
              <stop
                offset="0%"
                stopColor="#729ab9"
                stopOpacity="0.18"
              />

              <stop
                offset="65%"
                stopColor="#36536c"
                stopOpacity="0.08"
              />

              <stop
                offset="100%"
                stopColor="#182431"
                stopOpacity="0"
              />
            </radialGradient>

            <radialGradient id={degradadoNucleo}>
              <stop offset="0%" stopColor="#243b50" />
              <stop offset="100%" stopColor="#101b27" />
            </radialGradient>
          </defs>

          <circle
            cx="240"
            cy="240"
            r="230"
            fill={`url(#${degradadoAtmosfera})`}
          />

          <g className="anatomia-identidad__coordenadas">
            <circle
              cx="240"
              cy="240"
              r="202"
              stroke="#7392aa"
              strokeWidth="0.5"
              strokeDasharray="2 9"
              opacity="0.4"
            />

            <circle
              cx="240"
              cy="240"
              r="188"
              stroke="#7392aa"
              strokeWidth="0.5"
              opacity="0.18"
            />

            <path
              d="M240 16V38 M240 442V464 M16 240H38 M442 240H464"
              stroke="#a0bfd6"
              strokeWidth="1"
              opacity="0.6"
            />

            <path
              d="M240 38V442 M38 240H442"
              stroke="#7392aa"
              strokeWidth="0.5"
              strokeDasharray="3 7"
              opacity="0.15"
            />
          </g>

          <g className="anatomia-identidad__organismo">
            <g className="anatomia-identidad__curvas">
              {curvas.map((curva) => (
                <path
                  key={curva.identificador}
                  d={curva.trayectoria}
                  stroke={`url(#${degradadoCurvas})`}
                  strokeWidth={curva.grosor}
                  opacity={curva.opacidad}
                  strokeLinejoin="round"
                />
              ))}
            </g>
          </g>

          <g className="anatomia-identidad__referencias">
            <path
              d="M240 206V96H365"
              stroke="#9bb8ce"
              strokeWidth="0.7"
              strokeDasharray="3 5"
              opacity="0.65"
            />

            <circle
              cx="365"
              cy="96"
              r="3"
              fill="#a7c3d8"
            />

            <path
              d="M274 240H425"
              stroke="#9bb8ce"
              strokeWidth="0.7"
              strokeDasharray="3 5"
              opacity="0.65"
            />

            <circle
              cx="425"
              cy="240"
              r="3"
              fill="#a7c3d8"
            />

            <path
              d="M240 274V388H116"
              stroke="#9bb8ce"
              strokeWidth="0.7"
              strokeDasharray="3 5"
              opacity="0.65"
            />

            <circle
              cx="116"
              cy="388"
              r="3"
              fill="#a7c3d8"
            />
          </g>

          <g className="anatomia-identidad__nucleo">
            <circle
              cx="240"
              cy="240"
              r="43"
              stroke="#8baac2"
              strokeWidth="0.7"
              strokeDasharray="2 5"
            />

            <circle
              cx="240"
              cy="240"
              r="33"
              fill={`url(#${degradadoNucleo})`}
              stroke="#9bbbd3"
              strokeWidth="0.8"
            />

            <g className="anatomia-identidad__simbolo">
              <path
                d="M226 256V224L254 256V224"
                stroke="#d9e9f5"
                strokeWidth="2.4"
                strokeLinecap="square"
                strokeLinejoin="round"
              />

              <path
                d="M219 240H261"
                stroke="#a0bfd6"
                strokeWidth="0.6"
                opacity="0.5"
              />
            </g>

            <path
              className="anatomia-identidad__confirmacion"
              d="M224 240L235 251L257 228"
              stroke="#d0eee2"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          <g
            fill="#8ca9bf"
            fontSize="7"
            fontFamily="monospace"
            letterSpacing="1"
          >
            <text x="315" y="85">FIG. 01 / NÚCLEO</text>
            <text x="350" y="229">ESTRUCTURA</text>
            <text x="116" y="405">GEOMETRÍA / NXS</text>
          </g>
        </svg>
      </div>

      <div className="anatomia-identidad__inferior">
        <div className="anatomia-identidad__descripcion">
          <span>FIGURA 01 / ANATOMÍA DIGITAL</span>
          <strong>La identidad toma forma.</strong>
        </div>

        <div className="anatomia-identidad__estado">
          <span className="anatomia-identidad__indicador" />

          <span className="anatomia-identidad__reposo">
            En reposo
          </span>

          <span className="anatomia-identidad__correo">
            Identificación
          </span>

          <span className="anatomia-identidad__contrasena">
            Credenciales
          </span>

          <span className="anatomia-identidad__verificando">
            Procesando
          </span>

          <span className="anatomia-identidad__autenticado">
            Autenticado
          </span>
        </div>
      </div>
    </div>
  );
}