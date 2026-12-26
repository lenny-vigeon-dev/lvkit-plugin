<script setup lang="ts">
defineProps<{ label: string }>();
const model = defineModel<string>({ default: "" });
</script>

<template>
  <label class="base-input">
    <span>{{ label }}</span>
    <input v-model="model" />
  </label>
</template>

<style scoped>
.base-input { display: grid; gap: 4px; }
</style>
