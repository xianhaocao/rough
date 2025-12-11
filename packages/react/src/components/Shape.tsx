import React from 'react';
import type { ShapeType } from '../types';
import type { Options } from 'roughjs';

export interface ShapeProps {
  type: ShapeType;
  options?: Options;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  width?: number;
  height?: number;
  radius?: number;
  points?: [number, number][];
  path?: string;
  angle?: number;
  dir?: number;
}

export const Shape: React.FC<ShapeProps> = (props) => {
  // Shape will be rendered by Canvas component
  return React.createElement(React.Fragment, null);
};
