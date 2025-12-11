import type { Options, DrawingSurface, Drawable } from 'roughjs';

export type ShapeType = 'line' | 'rectangle' | 'ellipse' | 'circle' | 'polygon' | 'arc' | 'path';

export interface RoughOptions extends Options {
  type: ShapeType;
}

export interface RoughProps {
  options?: Options;
  children?: React.ReactNode;
}

export interface RoughElement {
  type: ShapeType;
  options: Options;
  drawable?: Drawable;
}
