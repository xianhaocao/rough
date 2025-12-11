import { App, defineComponent } from 'vue';
import Canvas from './Canvas.vue';
import Shape from './Shape.vue';
import Group from './Group.vue';
import CanvasProvider from './CanvasProvider.vue';
import type { ShapeType, ShapeProps, RoughConfig } from '../../shared/types';

export type {
  ShapeType,
  ShapeProps,
  RoughConfig
};

export {
  Canvas,
  Shape,
  Group,
  CanvasProvider
};

export default {
  install: (app: App) => {
    app.component('RoughCanvas', Canvas);
    app.component('RoughShape', Shape);
    app.component('RoughGroup', Group);
    app.component('RoughCanvasProvider', CanvasProvider);
  }
};
