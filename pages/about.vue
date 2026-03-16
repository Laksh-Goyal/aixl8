<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const mouseX = ref(0);
const mouseY = ref(0);

function onMove(e: MouseEvent) {
  mouseX.value = e.clientX;
  mouseY.value = e.clientY;
}

gsap.registerPlugin(ScrollTrigger);

function animateCount(
  el: HTMLElement,
  target: number,
  prefix: string,
  suffix: string,
  duration = 1500
) {
  let start: number | null = null;
  function step(ts: number) {
    if (start === null) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const value = Math.floor(progress * target);
    el.innerText = `${prefix}${value}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.innerText = `${prefix}${target}${suffix}`;
    }
  }
  requestAnimationFrame(step);
}

onMounted(() => {
  mouseX.value = window.innerWidth;
  mouseY.value = window.innerHeight / 2;
  window.addEventListener("mousemove", onMove);

  document.querySelectorAll<HTMLElement>(".js-count").forEach((el) => {
    const target = parseFloat(el.dataset.target || "0");
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";

    ScrollTrigger.create({
      trigger: el,
      start: "top 80%", // когда верх элемента пересечёт 80% высоты viewport
      onEnter: () => {
        animateCount(el, target, prefix, suffix);
      },
      once: true, // только один раз
    });
  });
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
        <!-- ============================ ABOUT ============================ -->
        <section id="about" class="overflow-hidden">
          <div class="container mx-auto">
            <!-- Ваш контент поверх -->
            <div
              class="relative z-[100] py-16 lg:py-32 flex flex-col justify-center"
            >
              <h2
                v-gsap.whenVisible.from="{ y: 20, opacity: 0 }"
                class="text-[45px] leading-[110%] sm:leading-[110%] text-white max-w-5xl inline-block sm:text-[75px] font-medium"
              >
                Why AiXL8 Is Your Ultimate Gateway to AI Innovation
              </h2>
              <div
                v-gsap.whenVisible.from="{ y: 20, opacity: 0 }"
                class="mt-6 text-left text-gray-200 max-w-[800px] text-base lg:text-lg MonaspaceNeo font-[300]"
              >
                Welcome to AiXL8 — a dedicated AI Research, Development, and
                Scale-Up Hub in the heart of Dubai. This is where entrepreneurs,
                investors, and experts come together to build technologies that
                define the future.
              </div>
              <div class="my-0 max-w-full w-full relative z-[100]">
                <dl
                  class="pt-6 sm:pt-16 grid grid-cols-2 gap-2 text-center sm:grid-cols-2 lg:grid-cols-2"
                >
                  <!-- Members -->
                  <div
                    class="flex flex-col bg-gradient-to-b border border-white/10 rounded-tl-2xl p-8"
                  >
                    <dd class="order-first text-3xl font-semibold text-white">
                      <span
                        class="js-count"
                        data-target="1200"
                        data-prefix=""
                        data-suffix="+"
                        >0</span
                      >
                    </dd>
                    <dt
                      class="mt-2 text-sm sm:text-base MonaspaceNeo font-[300] text-white"
                    >
                      Venture Capital Investors
                    </dt>
                  </div>

                  <!-- Events -->
                  <div
                    class="flex flex-col bg-gradient-to-b border border-white/10 rounded-tr-2xl p-8"
                  >
                    <dd class="order-first text-3xl font-semibold text-white">
                      <span
                        class="js-count"
                        data-target="3000"
                        data-prefix=""
                        data-suffix="+"
                        >0</span
                      >
                    </dd>
                    <dt
                      class="mt-2 text-sm sm:text-base MonaspaceNeo font-[300] text-white"
                    >
                      Private Investors
                    </dt>
                  </div>

                  <!-- Partners -->
                  <div
                    class="flex relative -top-[1px] flex-col bg-gradient-to-b border border-white/10 rounded-bl-2xl p-8"
                  >
                    <dd class="order-first text-3xl font-semibold text-white">
                      <span
                        class="js-count"
                        data-target="30"
                        data-prefix=""
                        data-suffix="+"
                        >0</span
                      >
                    </dd>
                    <dt
                      class="MonaspaceNeo font-[300] mt-2 text-sm sm:text-base text-white"
                    >
                      Corporate Partners
                    </dt>
                  </div>

                  <!-- Invested Capital -->
                  <div
                    class="flex flex-col relative bg-gradient-to-b border border-white/10 -top-[1px] rounded-br-2xl p-8"
                  >
                    <dd class="order-first text-3xl font-semibold text-white">
                      <span
                        class="js-count"
                        data-target="100"
                        data-prefix=""
                        data-suffix="+"
                        >0</span
                      >
                    </dd>
                    <dt
                      class="mt-2 text-sm sm:text-base MonaspaceNeo font-[300] text-white"
                    >
                      Founders & Growth-Stage Startups
                    </dt>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>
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
