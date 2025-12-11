<template>
  <slot></slot>
</template>

<script setup lang="ts">
import { inject, watch, onMounted, onBeforeUnmount } from 'vue';
import type { RoughCanvas } from '../../../src/canvas';

interface Props {
  x?: number;
  y?: number;
  rotation?: number;
  scale?: number | [number, number];
}

const props = withDefaults(defineProps<Props>(), {
  x: 0,
  y: 0,
  rotation: 0,
  scale: 1
});

const roughCanvas = inject<RoughCanvas | null>('roughCanvas', null);
const ctx = roughCanvas?.getContext('2d');

const applyTransform = () => {
  if (!ctx) return;
  
  ctx.save();
  ctx.translate(props.x, props.y);
  
  if (props.rotation !== 0) {
    ctx.rotate(props.rotation);
  }
  
  if (props.scale !== 1) {
    const sx = Array.isArray(props.scale) ? props.scale[0] : props.scale;
    const sy = Array.isArray(props.scale) ? props.scale[1] : props.scale;
    ctx.scale(sx, sy);
  }
};

const restoreTransform = () => {
  if (!ctx) return;
  ctx.restore();
};

onMounted(() => {
  applyTransform();
});

watch(() => [props.x, props.y, props.rotation, props.scale], () => {
  restoreTransform();
  applyTransform();
}, { deep: true });

onBeforeUnmount(() => {
  restoreTransform();
});
</script>
