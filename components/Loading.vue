<script setup lang="ts">
/**
 * Этот компонент просто занимает весь экран, пока родитель
 * не уберёт его из DOM (например, когда загрузятся данные).
 *
 * ⚙️  Использование:
 * <Preloader v-if="pageLoading" />
 * …
 * pageLoading = false // — как только всё готово
 */

import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'

/* мини-пульсация через GSAP (чтобы не доверять только CSS keyframes) */
const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'power1.inOut' } })
const boxRef = ref<HTMLElement | null>(null)

onMounted(() => {
  if (boxRef.value) {
    tl.to(boxRef.value, { scale: 1.06, duration: 1.9 })
  }
})

onBeforeUnmount(() => {
  tl.kill()
})
</script>

<template>
  <section class="preloader">
    <div ref="boxRef" class="box_section">
      <!-- логотип -->
      <img class="mx-auto w-3/4" src="/assets/img/home/logo.svg" alt="AiXL8 logo" />
      <!-- слой шума + круги -->
      <div class="texture_layer" />
    </div>
  </section>
</template>

<style scoped lang="scss">
/* ─────────── глобальные переменные (лучше вынести в assets/css/variables.css) ─────────── */
:root {
  --brand-green-main: #1f3b1d;  /* основной фон всего сайта  */
  --brand-green-light:#2b5b2b;  /* светлый штрих к центру     */
  --brand-green-dark: #0e1a0c;  /* затемнение к краям         */
}

/* ─────────── полноэкранный фон ─────────── */
.preloader {
  @apply fixed inset-0 z-[100] flex items-center justify-center;

  /* fallback-цвет */
  background-color: #1f3b1d;

  /* 1-й слой — радиальный градиент, 2-й — шум в SVG- data URI */
  background-image:
    radial-gradient(
      circle at center,
      #1f3b1d 0%,
      #1f3b1d 40%,
      #0e1a0c 100%
    ),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='4'%3E%3C/feTurbulence%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23f)' opacity='0.15'/%3E%3C/svg%3E");

  background-size: cover;
}

/* ─────────── центральная карточка ─────────── */
.box_section {
  position: relative;
  width: 220px;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 24px;
  background: rgba(0, 0, 0, 0.35);
  overflow: hidden;
  /* плавное появление самой карточки */
  animation: fade-in 0.8s ease-out;
}

/* шум + еле заметные кружки поверх (можно убрать) */
.texture_layer {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(circle 2px, rgba(255,255,255,0.15) 0, transparent 100%),
    radial-gradient(circle 1px, rgba(255,255,255,0.12) 0, transparent 100%);
  background-repeat: repeat;
  background-size: 40px 40px, 80px 80px;
  pointer-events: none;
}

/* ─────────── анимации ─────────── */
@keyframes fade-in {
  0% { opacity: 0; transform: scale(0.96); }
  100% { opacity: 1; transform: scale(1); }
}
</style>
