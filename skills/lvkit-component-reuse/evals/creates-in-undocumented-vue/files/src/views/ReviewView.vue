<script setup lang="ts">
import { ref } from "vue";
import BaseCard from "../components/BaseCard.vue";
import BaseInput from "../components/BaseInput.vue";

const comment = ref("");
</script>

<template>
  <BaseCard>
    <h1>Leave a review</h1>
    <BaseInput v-model="comment" label="Comment" />
  </BaseCard>
</template>
