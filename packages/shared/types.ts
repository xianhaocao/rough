import type { Options } from '../../src/core';
import type { Point } from '../../src/geometry';

export type ShapeType = 
  | 'line'
  | 'rectangle'
  | 'ellipse'
  | 'circle'
  | 'linearPath'
  | 'polygon'
  | 'arc'
  | 'curve'
  | 'path';

export interface ShapeProps extends Options {
  type: ShapeType;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  diameter?: number;
  points?: Point[] | Point[][];
  d?: string;
  start?: number;
  stop?: number;
  closed?: boolean;
  seed?: number;
  id?: string;
  className?: string;
  style?: React.CSSProperties | Record<string, any>;
}

export interface RoughConfig {
  maxRandomnessOffset?: number;
  roughness?: number;
  bowing?: number;
  stroke?: string;
  strokeWidth?: number;
  curveFitting?: number;
  curveTightness?: number;
  curveStepCount?: number;
  fill?: string;
  fillStyle?: string;
  fillWeight?: number;
  hachureAngle?: number;
  hachureGap?: number;
  simplification?: number;
  dashOffset?: number;
  dashGap?: number;
  zigzagOffset?: number;
  seed?: number;
  strokeLineDash?: number[];
  strokeLineDashOffset?: number;
  fillLineDash?: number[];
  fillLineDashOffset?: number;
  disableMultiStroke?: boolean;
  disableMultiStrokeFill?: boolean;
  preserveVertices?: boolean;
  fixedDecimalPlaceDigits?: number;
  fillShapeRoughnessGain?: number;
}
