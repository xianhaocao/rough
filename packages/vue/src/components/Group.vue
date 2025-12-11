<template>
  <div ref="groupRef">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Options } from 'roughjs';

interface GroupProps {
  options?: Options;
}

defineProps<GroupProps>();
const groupRef = ref<HTMLDivElement | null>(null);
</script>
