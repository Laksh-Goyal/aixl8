<script lang="ts" setup>
defineProps<{
  title: string;
  description: string;
  views: number;
  onShare: () => void;
}>();
</script>

<template>
  <header class="space-y-4">
    <h1 class="text-[38px] sm:text-6xl font-medium leading-[120%] text-white">
      {{ title }}
    </h1>

    <p class="text-[18px] mt-8 inline-block sm:text-[20px] text-gray-300">
      {{ description }}
    </p>
  </header>
</template>
