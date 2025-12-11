<template>
  <canvas ref="canvasRef" :width="width" :height="height" :style="style"></canvas>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import rough from 'roughjs';
import type { Options } from '../types';

interface CanvasProps {
  width: number;
  height: number;
  options?: Options;
  style?: Record<string, any>;
}

const props = defineProps<CanvasProps>();
const canvasRef = ref<HTMLCanvasElement | null>(null);
const surface = ref<DrawingSurface | null>(null);

onMounted(() => {
  if (!canvasRef.value) return;

  const canvas = canvasRef.value;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  surface.value = createCanvas(ctx);
});

onUnmounted(() => {
  surface.value = null;
});

watch(
  [() => props.options],
  () => {
    if (!surface.value) return;

    // Clear canvas
    const canvas = surface.value.canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Render children
  },
  { deep: true }
);
</script>
