<template>
  <slot></slot>
</template>

<script setup lang="ts">
import { provide } from 'vue';
import type { RoughCanvas } from '../../../src/canvas';

interface Props {
  roughCanvas: RoughCanvas;
}

const props = defineProps<Props>();

provide('roughCanvas', props.roughCanvas);
</script>
