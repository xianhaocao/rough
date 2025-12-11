<template>
  <canvas
    ref="canvasRef"
    :width="width"
    :height="height"
    :style="computedStyle"
    v-bind="$attrs"
  >
    <slot></slot>
  </canvas>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import rough from 'roughjs';
import type { RoughCanvas } from '../../../src/canvas';
import type { RoughConfig } from '../../shared/types';

interface Props {
  width?: number | string;
  height?: number | string;
  options?: RoughConfig;
}

interface Emits {
  (e: 'ready', canvas: RoughCanvas): void;
}

const props = withDefaults(defineProps<Props>(), {
  width: 800,
  height: 600
});

const emit = defineEmits<Emits>();

const canvasRef = ref<HTMLCanvasElement | null>(null);
const roughCanvas = ref<RoughCanvas | null>(null);

const computedStyle = computed(() => ({
  display: 'block'
}));

onMounted(() => {
  if (!canvasRef.current) return;
  
  const canvas = canvasRef.current;
  const config = props.options ? { options: props.options } : undefined;
  const rc = rough.canvas(canvas, config);
  roughCanvas.value = rc;
  
  emit('ready', rc);
});

onBeforeUnmount(() => {
  roughCanvas.value = null;
});

defineExpose({
  roughCanvas,
  getContext: () => canvasRef.current?.getContext('2d'),
  redraw: () => {
    // Force re-render children
    roughCanvas.value = roughCanvas.value;
  }
});
</script>
