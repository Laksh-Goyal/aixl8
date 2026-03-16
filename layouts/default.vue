<script setup lang="ts">
import { onMounted, ref, nextTick, watch } from "vue";
import { useRoute } from "vue-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Loading from "@/components/Loading.vue";

gsap.registerPlugin(ScrollTrigger);

const isLoading = ref(true);
const route = useRoute();

// Refresh ScrollTrigger on route change
watch(
  () => route.path,
  () => {
    nextTick(() => {
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500); // Give enough time for transition and DOM rendering
    });
  }
);

function waitForLoad(): Promise<void> {
  return new Promise((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", () => resolve(), { once: true });
  });
}

onMounted(async () => {
  await Promise.all([
    waitForLoad(),
    new Promise<void>((res) => setTimeout(res, 1000)),
  ]);
  await nextTick();

  // отключаем пульс из CSS, чтобы GSAP мог менять transform
  document
    .querySelectorAll<HTMLElement>(".box_section")
    .forEach((el) => (el.style.animation = "none"));

  const tl = gsap.timeline({
    defaults: { duration: 1, ease: "power1.out" },
    onComplete: () => {
      isLoading.value = false;
    },
  });
  tl.to(".box_section", {
    scale: 2,
    opacity: 0,
    transformOrigin: "50% 50%",
  }).to(".preloader", { opacity: 0 }, "<");
});
const isOpen = useIsheaderBurgerStore();
</script>

<template>
  <Html>
    <!-- head… -->
    <Body :class="{ 'overflow-hidden': isLoading || !isOpen.isOpening }">
      <main class="relative">
        <img
          class="fixed h-[100vh] left-0 top-0 z-[50] w-full opacity-20"
          src="/img/home/bg.png"
          alt=""
        />
        <!-- прелоадер -->
        <Loading v-if="isLoading" />

        <!-- основной контент, обёрнутый в transition -->
        <transition name="fade" appear>
          <div v-if="!isLoading" class="main-content">
            <TheHeader />
            <slot />
            <TheFooter />
          </div>
        </transition>
      </main>
    </Body>
  </Html>
</template>

<style scoped>
/* прелоадер всё ещё absolute и full-screen */
.preloader {
  /* … */
}

/* transition для плавного появления */
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease-out;
}

/* ваш контент, который будет фадиться */
.main-content {
  /* можно задать initial styles, если нужно */
}
</style>
