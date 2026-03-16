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
  <a
    :href="link"
    class="btn border border-[#ffffff59] rounded-[10px] pt-3.5 pb-3 px-8"
  >
    <span class="btn__text font-medium text-white"><slot /></span>
  </a>
</template>
