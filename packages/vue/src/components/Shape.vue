<template>
  <div ref="shapeRef"></div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { ShapeType } from '../types';
import type { Options } from 'roughjs';

interface ShapeProps {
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

defineProps<ShapeProps>();
const shapeRef = ref<HTMLDivElement | null>(null);
</script>
