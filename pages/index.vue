<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

const { t, locale, availableLocales, locales, tm } = useI18n();
const router = useRouter();
const route = useRoute();
import { ref, onMounted, onBeforeUnmount } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BlogAll } from "#components";
const mouseX = ref(0);
const mouseY = ref(0);

function onMove(e: MouseEvent) {
  mouseX.value = e.clientX;
  mouseY.value = e.clientY;
}

onMounted(() => {
  // инициализируем координаты один раз на клиенте
  mouseX.value = window.innerWidth;
  mouseY.value = window.innerHeight / 2;

  window.addEventListener("mousemove", onMove);
});

onBeforeUnmount(() => {
  window.removeEventListener("mousemove", onMove);
});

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
/** Извлекаем строку из любого «сырого» сообщения (функция, AST‑объект или простая строка) */
function unwrap(msg: unknown): string {
  if (typeof msg === "function") {
    // runtimeOnly=false → шаблон‑функция
    return msg({});
  }
  if (msg && typeof msg === "object") {
    const m = msg as any;
    // vue-i18n прекомпилировал в AST‑объект с полем .body.static
    if (m.body && typeof m.body.static === "string") {
      return m.body.static;
    }
    // или есть поле .source
    if (typeof m.source === "string") {
      return m.source;
    }
    // или простое значение
    if (typeof m.value === "string") {
      return m.value;
    }
  }
  // на всякий случай
  return String(msg);
}

/** Берём «сырые» сообщения и сразу разворачиваем в string[] */
function translateArray(path: string): string[] {
  const raw = tm(path) as unknown[];
  return raw.map(unwrap);
}

// Управление видимостью на мобильных
const showAllR = ref(false);

// Показываем либо всё, либо только первые 8 на мобильных
const displayedPeopleR = computed(() =>
  showAllR.value ? testimonials : testimonials.slice(0, 6)
);

///////////////////////////////////////////////
onMounted(() => {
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

const loading = ref(false);

function handleSubmit(e: Event) {
  loading.value = true;
  // allow native form submission to continue
}

const sectionRef = ref<HTMLElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);

let rafId = 0;
let count = 0;
const RES = 100;

let ro: ResizeObserver | null = null; // ← добавили
let resizeHandler: (() => void) | null = null;

function initCanvas() {
  const section = sectionRef.value!;
  const canvas = canvasRef.value!;
  const ctx = canvas.getContext("2d")!;

  canvas.width = RES;
  canvas.height = RES;

  const resize = () => {
    const widthPx = section.clientWidth;
    const heightPx = section.scrollHeight;
    canvas.style.width = widthPx + "px";
    canvas.style.height = heightPx + "px";
  };

  resizeHandler = resize;
  ro = new ResizeObserver(resize);
  ro.observe(section);

  window.addEventListener("resize", resize);
  resize();

  // ← Управляемая скорость (меньше — медленнее). Попробуйте 0.25–0.5
  const SPEED = 0.3;

  let last = performance.now();
  let time = 0;

  function draw(now: number) {
    const dt = (now - last) / 1000; // сек/кадр
    last = now;
    time += dt * SPEED;

    const imageData = ctx.createImageData(RES, RES);
    const data = imageData.data;

    // было: const t = count * 0.02;
    const t = time;

    for (let x = 0; x < RES; x++) {
      for (let y = 0; y < RES; y++) {
        const idx = 4 * (x + y * RES);
        const nx = Math.sin(x * 0.15 + t * 1.2);
        const ny = Math.sin(y * 0.15 + t * 1.7);
        let mix = (nx + ny) * 0.5 * 0.5 + 0.5;
        mix = Math.max(0, Math.min(1, mix));
        data[idx]     = 3  * (1 - mix) + 13 * mix;
        data[idx + 1] = 62 * (1 - mix) + 26 * mix;
        data[idx + 2] = 33 * (1 - mix) + 11 * mix;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);
    rafId = requestAnimationFrame(draw);
  }

  // первый запуск — фиксируем начальное время
  rafId = requestAnimationFrame((now) => { last = now; draw(now); });
}

onMounted(() => nextTick().then(initCanvas));

onUnmounted(() => {
  cancelAnimationFrame(rafId);
  ro?.disconnect();
  if (resizeHandler) window.removeEventListener("resize", resizeHandler);
});

import { nextTick } from "vue";

function goToMembership() {
  const hash = "#membership";
  const root = locale.value === "en" ? "/accelerator" : `/${locale.value}/accelerator`;

  router.push({ path: root, hash });
}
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

    <!-- PAGE WRAPPER -->
    <div
      class="min-h-screen flex flex-col bg-[#0e1a0c] text-white font-sans selection:bg-sky-600/50"
    >
      <!-- ============================ HERO ============================ -->
      <header class="relative flex items-center h-[100vh] overflow-hidden">
        <div class="container mx-auto">
          <!-- Background video -->
          <video
            class="absolute inset-0 w-full h-full object-cover pointer-events-none"
            autoplay
            muted
            loop
            playsinline
            src="/img/home/01.mp4"
          />

          <!-- Overlays -->

          <div class="absolute inset-0 bg-[#10441766]" />

          <!-- HERO CONTENT -->
          <div
            class="relative z-[100] max-w-6xl w-full flex flex-col md:flex-row mt-32 md:space-x-10 py-28 sm:py-36"
          >
            <!-- Copy -->
            <div class="max-w-[750px] mx-auto md:mx-0 text-left">
              <h1
                class="text-[55px] leading-[110%] sm:leading-[110%] sm:text-[95px] font-medium"
              >
                AI Research & Development Hub & Accelerator
              </h1>

              <p
                class="MonaspaceNeo font-[300] text-base text-gray-200 sm:text-lg flex items-center max-w-[600px] mt-5 leading-[160%] justify-start"
              >
                AiXL8 is a next-generation innovation hub and accelerator built
                to empower founders, startups, and enterprises in the AI space.
                We don’t just help launch ventures — we create the conditions
                for them to thrive on a global scale
              </p>

              <Button
                @click.prevent="goToMembership"
                class="mt-10 bg-white text-black px-16 font-medium MonaspaceNeo"
                >Apply Now</Button
              >
            </div>
          </div>
        </div>
      </header>

      <div ref="sectionRef" class="relative">
        <canvas
          ref="canvasRef"
          class="absolute inset-0 w-full h-full block"
          style="z-index: 0"
        ></canvas>

        <!-- NAVIGATION GRID -->
        <section class="relative z-[100] py-24 sm:py-32">
          <div class="container mx-auto px-6 lg:px-[10%] xl:px-[15%]">
            <h2 class="text-4xl sm:text-6xl font-medium text-white text-center mb-16">Explore AiXL8</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
              <!-- AIXL8.media -->
              <NuxtLink to="/media" class="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                <h3 class="text-2xl font-semibold text-white mb-4">AIXL8.media</h3>
                <p class="text-gray-300 MonaspaceNeo font-[300]">Connecting the AI world with news, insights, and media that matter.</p>
                <div class="mt-6 text-[#028140] font-medium group-hover:translate-x-2 transition-transform inline-block">Explore &rarr;</div>
              </NuxtLink>
              <!-- News -->
              <NuxtLink to="/news" class="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                <h3 class="text-2xl font-semibold text-white mb-4">News</h3>
                <p class="text-gray-300 MonaspaceNeo font-[300]">Latest updates, insights, and stories from the AiXL8 ecosystem.</p>
                <div class="mt-6 text-[#028140] font-medium group-hover:translate-x-2 transition-transform inline-block">Explore &rarr;</div>
              </NuxtLink>
              <!-- R&D -->
              <NuxtLink to="/r-and-d" class="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                <h3 class="text-2xl font-semibold text-white mb-4">R&D</h3>
                <p class="text-gray-300 MonaspaceNeo font-[300]">Pushing the boundaries of artificial intelligence research and development.</p>
                <div class="mt-6 text-[#028140] font-medium group-hover:translate-x-2 transition-transform inline-block">Explore &rarr;</div>
              </NuxtLink>
              <!-- Accelerator -->
              <NuxtLink to="/accelerator" class="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                <h3 class="text-2xl font-semibold text-white mb-4">Accelerator</h3>
                <p class="text-gray-300 MonaspaceNeo font-[300]">Your all-in-one launchpad for turning an idea into a scalable business.</p>
                <div class="mt-6 text-[#028140] font-medium group-hover:translate-x-2 transition-transform inline-block">Explore &rarr;</div>
              </NuxtLink>
              <!-- Hub -->
              <NuxtLink to="/hub" class="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                <h3 class="text-2xl font-semibold text-white mb-4">The Hub</h3>
                <p class="text-gray-300 MonaspaceNeo font-[300]">State-of-the-art coworking spaces, networking events, and community.</p>
                <div class="mt-6 text-[#028140] font-medium group-hover:translate-x-2 transition-transform inline-block">Explore &rarr;</div>
              </NuxtLink>
              <!-- AI Academy -->
              <NuxtLink to="/academy" class="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                <h3 class="text-2xl font-semibold text-white mb-4">AI Academy</h3>
                <p class="text-gray-300 MonaspaceNeo font-[300]">Master AI with industry-leading courses and expert instructors.</p>
                <div class="mt-6 text-[#028140] font-medium group-hover:translate-x-2 transition-transform inline-block">Explore &rarr;</div>
              </NuxtLink>
              <!-- About Us -->
              <NuxtLink to="/about" class="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors sm:col-span-2">
                <h3 class="text-2xl font-semibold text-white mb-4">About Us</h3>
                <p class="text-gray-300 MonaspaceNeo font-[300]">Learn why AiXL8 is your ultimate gateway to AI innovation, and check out our growing ecosystem of partners, startups, and investors.</p>
                <div class="mt-6 text-[#028140] font-medium group-hover:translate-x-2 transition-transform inline-block">Explore &rarr;</div>
              </NuxtLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>
<style lang="scss" scoped>
/* наверху, чтобы градиент рендрился над всем */
.cursor-gradient {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 50;

  background:
    radial-gradient(
      circle 400px at var(--mouseX) var(--mouseY),
      rgba(30, 87, 30, 0.4) 0%,
      /* крупное мягкое свечение */ transparent 80%
    ),
    radial-gradient(
      circle 200px at var(--mouseX) var(--mouseY),
      rgba(14, 69, 14, 0.3) 0%,
      /* маленькое яркое свечение */ transparent 90%
    );

  /* чуть мягче размытие */
  filter: blur(15px);

  /* overlay или screen — можно поиграться */
  mix-blend-mode: screen;

  /* торчать над всем */
  transform: translateZ(0);
  transition: background-position 0.1s ease-out;
}
</style>
