<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { type LabelVariants, labelVariants } from ".";

const props = defineProps<{
  class?: HTMLAttributes["class"];
  variant?: LabelVariants["variant"];
  size?: LabelVariants["size"];
}>();
</script>

<template>
  <label :class="cn(labelVariants({ variant, size }), props.class)">
    <slot />
  </label>
</template>
