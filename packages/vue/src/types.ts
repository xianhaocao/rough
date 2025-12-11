import type { RoughCanvas } from 'roughjs';

// Define the types that were previously imported directly from roughjs
export type Options = Parameters<RoughCanvas['rectangle']>[3];
export type Drawable = ReturnType<RoughCanvas['rectangle']>;
export type DrawingSurface = CanvasRenderingContext2D;

export type ShapeType = 'line' | 'rectangle' | 'ellipse' | 'circle' | 'polygon' | 'arc' | 'path';

export interface RoughOptions extends Options {
  type: ShapeType;
}

export interface RoughProps {
  options?: Options;
  children?: any;
}

export interface RoughElement {
  type: ShapeType;
  options: Options;
  drawable?: Drawable;
}
