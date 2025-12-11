import Canvas from './Canvas';
import Shape from './Shape';
import Group from './Group';
import { CanvasProvider, useRoughCanvas } from './CanvasContext';
import type { CanvasProps, CanvasHandle } from './Canvas';
import type { ShapeComponentProps } from './Shape';
import type { GroupProps } from './Group';
import type { ShapeType, ShapeProps, RoughConfig } from '../../shared/types';

export type {
  CanvasProps,
  CanvasHandle,
  ShapeComponentProps,
  GroupProps,
  ShapeType,
  ShapeProps,
  RoughConfig
};

export {
  Canvas,
  Shape,
  Group,
  CanvasProvider,
  useRoughCanvas
};

export default {
  Canvas,
  Shape,
  Group,
  CanvasProvider,
  useRoughCanvas
};
