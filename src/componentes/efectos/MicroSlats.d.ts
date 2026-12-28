
import type { CSSProperties, ComponentType } from 'react';

interface PropiedadesMicroSlats {
  preset?: 'swell' | 'tide' | 'storm' | 'signal';
  color?: string;
  glintColor?: string;
  backgroundColor?: string;
  slatWidth?: number;
  slatHeight?: number;
  gap?: number;
  roundness?: number;
  interactive?: boolean;
  cursorStrength?: number;
  cursorSize?: number;
  swirl?: number;
  trail?: number;
  lean?: number;
  intro?: boolean;
  scale?: number;
  speed?: number;
  direction?: number;
  chop?: number;
  stretch?: number;
  glint?: number;
  contrast?: number;
  perspective?: number;
  fog?: number;
  introDuration?: number;
  paused?: boolean;
  className?: string;
  style?: CSSProperties;
}

declare const MicroSlats: ComponentType<PropiedadesMicroSlats>;

export default MicroSlats;
