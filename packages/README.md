# Rough.js Wrappers

React and Vue 3 component libraries for Rough.js, providing declarative APIs for creating hand-drawn style graphics.

## Packages

### rough-react
React components library for Rough.js

### rough-vue
Vue 3 components library for Rough.js

## Installation

### React
```bash
npm install rough-react
# or
yarn add rough-react
# or
pnpm add rough-react
```

### Vue
```bash
npm install rough-vue
# or
yarn add rough-vue
# or
pnpm add rough-vue
```

## Usage

### React Example

```tsx
import { Canvas, Shape } from 'rough-react';

export function App() {
  return (
    <Canvas width={800} height={600} options={{ roughness: 1.5 }}>
      <Shape
        type="rectangle"
        x={50}
        y={50}
        width={200}
        height={100}
        fill="#ff6b6b"
        stroke="#333"
        strokeWidth={2}
      />
      <Shape
        type="circle"
        x={400}
        y={100}
        diameter={150}
        fill="#4ecdc4"
        fillStyle="hachure"
      />
      <Shape
        type="line"
        x1={50}
        y1={200}
        x2={750}
        y2={200}
        strokeWidth={3}
      />
    </Canvas>
  );
}
```

### Vue Example

```vue
<template>
  <RoughCanvas :width="800" :height="600" :options="{ roughness: 1.5 }" @ready="onCanvasReady">
    <RoughCanvasProvider :roughCanvas="roughCanvas">
      <RoughShape
        type="rectangle"
        :x="50"
        :y="50"
        :width="200"
        :height="100"
        fill="#ff6b6b"
        stroke="#333"
        :strokeWidth="2"
      />
      <RoughShape
        type="circle"
        :x="400"
        :y="100"
        :diameter="150"
        fill="#4ecdc4"
        fillStyle="hachure"
      />
    </RoughCanvasProvider>
  </RoughCanvas>
</template>

<script setup lang="ts">
import { RoughCanvas, RoughShape, RoughCanvasProvider } from 'rough-vue';
import type { RoughCanvas as RoughCanvasType } from '../../src/canvas';

const roughCanvas = ref<RoughCanvasType | null>(null);

const onCanvasReady = (canvas: RoughCanvasType) => {
  roughCanvas.value = canvas;
};
</script>
```

## Components

### Canvas
The canvas wrapper component that creates the Rough.js canvas instance.

**Props:**
- `width?: number | string` - Canvas width (default: 800)
- `height?: number | string` - Canvas height (default: 600)
- `options?: RoughConfig` - Global Rough.js options
- All standard canvas HTML attributes

### Shape
A shape component that renders Rough.js shapes.

**Props:**
- `type: ShapeType` - Shape type (line, rectangle, ellipse, circle, linearPath, polygon, arc, curve, path)
- Shape-specific properties (x, y, width, height, points, d, etc.)
- All Rough.js drawing options

### Group
A group component for applying transformations to multiple shapes.

**Props:**
- `x?: number` - Translation X (default: 0)
- `y?: number` - Translation Y (default: 0)
- `rotation?: number` - Rotation in radians (default: 0)
- `scale?: number | [number, number]` - Scale factor (default: 1)

## Configuration Options

All Rough.js options are supported:

- `roughness: number` - Shape roughness (default: 1)
- `bowing: number` - Bowing factor (default: 1)
- `stroke: string` - Stroke color (default: 'black')
- `strokeWidth: number` - Stroke width (default: 1)
- `fill: string` - Fill color
- `fillStyle: string` - Fill style (hachure, solid, zigzag, cross-hatch, dots, dashed)
- `fillWeight: number` - Fill weight (default: -1)
- `hachureAngle: number` - Hachure angle (default: -41)
- `hachureGap: number` - Hachure gap size (default: -1)
- `curveTightness: number` - Curve tightness (default: 0)
- `seed: number` - Randomization seed
- and more...

## TypeScript Support

Both libraries are written in TypeScript and provide full type definitions for all components and configuration options.

## License
MIT
