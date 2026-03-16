<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { BlogAll } from "#components";

const mouseX = ref(0);
const mouseY = ref(0);

function onMove(e: MouseEvent) {
  mouseX.value = e.clientX;
  mouseY.value = e.clientY;
}

onMounted(() => {
  mouseX.value = window.innerWidth;
  mouseY.value = window.innerHeight / 2;
  window.addEventListener("mousemove", onMove);
});

onBeforeUnmount(() => {
  window.removeEventListener("mousemove", onMove);
});
</script>
<template>
  <main class="overflow-hidden">
    <div
      class="cursor-gradient translate-x-[90%]"
      :style="{
        '--mouseX': mouseX + 'px',
        '--mouseY': mouseY + 'px',
      }"
    ></div>

    <div
      class="min-h-screen pt-32 pb-16 flex flex-col bg-[#0e1a0c] text-white font-sans selection:bg-sky-600/50"
    >
      <BlogAll />
    </div>
  </main>
</template>
<style lang="scss" scoped>
.cursor-gradient {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 50;
  background:
    radial-gradient(
      circle 400px at var(--mouseX) var(--mouseY),
      rgba(30, 87, 30, 0.4) 0%,
      transparent 80%
    ),
    radial-gradient(
      circle 200px at var(--mouseX) var(--mouseY),
      rgba(14, 69, 14, 0.3) 0%,
      transparent 90%
    );
  filter: blur(15px);
  mix-blend-mode: screen;
  transform: translateZ(0);
  transition: background-position 0.1s ease-out;
}
</style>
