<script setup>
import { ref } from "vue";

// Объявление свойств (props)
const props = defineProps({
  link: {
    type: String,
    default: "/",
  },
});
</script>
<template>
  <a :href="link" class="btn rounded-[10px] bg-white pt-3.5 pb-3 px-8">
    <span class="btn__text font-medium text-black"><slot /></span>
  </a>
</template>
