<script setup lang="ts">
defineProps<{ amount: number }>();
</script>

<template>
  <span class="price-tag">{{ amount.toFixed(2) }} €</span>
</template>
