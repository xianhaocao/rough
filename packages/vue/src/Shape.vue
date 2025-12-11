<template>
  <slot></slot>
</template>

<script setup lang="ts">
import { inject, watch, onMounted, onBeforeUnmount } from 'vue';
import type { Drawable } from '../../../src/core';
import type { ShapeProps } from '../../shared/types';

interface EmitEvents {
  (e: 'click'): void;
  (e: 'mouseenter'): void;
  (e: 'mouseleave'): void;
  (e: 'mousedown'): void;
  (e: 'mouseup'): void;
}

const props = defineProps<ShapeProps>();
const emit = defineEmits<EmitEvents>();

const roughCanvas = inject<RoughCanvas | null>('roughCanvas', null);
const drawable = ref<Drawable | null>(null);

const drawShape = () => {
  if (!roughCanvas) return;

  const gen = roughCanvas.generator;
  let newDrawable: Drawable;

  switch (props.type) {
    case 'line':
      newDrawable = gen.line(
        props.x1 || 0,
        props.y1 || 0,
        props.x2 || 100,
        props.y2 || 100,
        props
      );
      break;
    case 'rectangle':
      newDrawable = gen.rectangle(
        props.x || 0,
        props.y || 0,
        props.width || 100,
        props.height || 100,
        props
      );
      break;
    case 'ellipse':
      newDrawable = gen.ellipse(
        props.x || 0,
        props.y || 0,
        props.width || 100,
        props.height || 50,
        props
      );
      break;
    case 'circle':
      newDrawable = gen.circle(
        props.x || 0,
        props.y || 0,
        props.diameter || 100,
        props
      );
      break;
    case 'linearPath':
      newDrawable = gen.linearPath(
        props.points || [],
        props
      );
      break;
    case 'polygon':
      newDrawable = gen.polygon(
        props.points || [],
        props
      );
      break;
    case 'arc':
      newDrawable = gen.arc(
        props.x || 0,
        props.y || 0,
        props.width || 100,
        props.height || 50,
        props.start || 0,
        props.stop || Math.PI / 2,
        props.closed || false,
        props
      );
      break;
    case 'curve':
      newDrawable = gen.curve(
        props.points || [],
        props
      );
      break;
    case 'path':
      newDrawable = gen.path(
        props.d || '',
        props
      );
      break;
    default:
      throw new Error(`Unsupported shape type: ${props.type}`);
  }

  drawable.value = newDrawable;
  roughCanvas.draw(newDrawable);
};

onMounted(() => {
  drawShape();
});

watch(() => props, () => {
  drawShape();
}, { deep: true });

onBeforeUnmount(() => {
  drawable.value = null;
});
</script>
