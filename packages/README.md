# Rough.js React and Vue Components

Rough.js React and Vue components for creating hand-drawn, sketchy graphics.

## Installation

### React
```bash
npm install rough-react
```

### Vue
```bash
npm install rough-vue
```

## Usage

### React

```jsx
import React from 'react';
import { Canvas, Shape } from 'rough-react';

function App() {
  return (
    <Canvas width={600} height={400} style={{ border: '1px solid #ccc' }}>
      <Shape
        type="rectangle"
        x1={50}
        y1={50}
        width={150}
        height={100}
        options={{ roughness: 1.5, fill: 'red' }}
      />
      <Shape
        type="circle"
        x1={250}
        y1={100}
        radius={50}
        options={{ fill: 'blue' }}
      />
    </Canvas>
  );
}
```

### Vue

```vue
<template>
  <Canvas width="600" height="400" style="border: 1px solid #ccc">
    <Shape
      type="rectangle"
      :x1="50"
      :y1="50"
      :width="150"
      :height="100"
      :options="{ roughness: 1.5, fill: 'red' }"
    />
    <Shape
      type="circle"
      :x1="250"
      :y1="100"
      :radius="50"
      :options="{ fill: 'blue' }"
    />
  </Canvas>
</template>

<script setup>
import { Canvas, Shape } from 'rough-vue';
</script>
```

## Components

### Canvas

The Canvas component is the main container for Rough.js graphics.

#### Props
- `width: number` - Width of the canvas
- `height: number` - Height of the canvas
- `options?: Options` - Global Rough.js options
- `style?: React.CSSProperties` (React) or `style?: Record<string, any>` (Vue) - CSS styles for the canvas

### Shape

The Shape component renders a single Rough.js shape.

#### Props
- `type: string` - Type of shape to render (line, rectangle, ellipse, circle, polygon, arc, path)
- `options?: Options` - Rough.js options for the shape
- `x1?: number` - X coordinate of the starting point (used for line, arc)
- `y1?: number` - Y coordinate of the starting point (used for line, arc)
- `x2?: number` - X coordinate of the ending point (used for line, arc)
- `y2?: number` - Y coordinate of the ending point (used for line, arc)
- `width?: number` - Width of the shape (used for rectangle, ellipse)
- `height?: number` - Height of the shape (used for rectangle, ellipse)
- `radius?: number` - Radius of the circle (used for circle)
- `points?: [number, number][]` - Array of points for polygon (used for polygon)
- `path?: string` - SVG path data (used for path)
- `angle?: number` - Angle of the arc (used for arc)
- `dir?: number` - Direction of the arc (used for arc)

### Group

The Group component is used to group multiple Shape components together.

#### Props
- `options?: Options` - Rough.js options for the group

## Rough.js Options

For more information on Rough.js options, see the [Rough.js documentation](https://roughjs.com/docs/).
