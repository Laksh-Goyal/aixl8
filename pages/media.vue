<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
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
      class="min-h-screen flex flex-col bg-[#0e1a0c] text-white font-sans selection:bg-sky-600/50"
    >
      <header class="relative flex items-center h-[100vh] overflow-hidden">
        <div class="container mx-auto">
          <video
            class="absolute inset-0 w-full h-full object-cover pointer-events-none"
            autoplay
            muted
            loop
            playsinline
            src="/img/home/01.mp4"
          />
          <div class="absolute inset-0 bg-[#10441766]" />

          <div
            class="relative z-[100] max-w-6xl w-full flex flex-col md:flex-row mt-32 md:space-x-10 py-28 sm:py-36"
          >
            <div class="max-w-[750px] mx-auto md:mx-0 text-left">
              <h1
                class="text-[55px] leading-[110%] sm:leading-[110%] sm:text-[95px] font-medium"
              >
                AIXL8.media
              </h1>

              <p
                class="MonaspaceNeo font-[300] text-base text-gray-200 sm:text-lg flex items-center max-w-[600px] mt-5 leading-[160%] justify-start"
              >
                Connecting the AI world with news, insights, and media that matter. Coming Soon.
              </p>
            </div>
          </div>
        </div>
      </header>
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
