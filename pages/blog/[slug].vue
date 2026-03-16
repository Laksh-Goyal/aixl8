<script lang="ts" setup>
import { computed, onMounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useBlog } from "@/composables/blog/useBlog";
import { useToast } from "@/components/ui/toast/use-toast";
const { blog, relatedPosts } = await useBlog();
export interface BlogDoc {
  path: string;
  meta: {
    h1: string;
    p: string;
    link: string;
    mainImage: string;
    view: number;
  };
}

const { toast } = useToast();

const currentLink = computed(() =>
  typeof window !== "undefined" ? window.location.href : ""
);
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

// -- animations -------------------------------------------------------
gsap.registerPlugin(ScrollTrigger);
onMounted(() => {
  gsap.utils.toArray(".fadeImgScroll").forEach((el) => {
    const element = el as HTMLElement;
    gsap.fromTo(
      element,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 80%" },
      }
    );
  });
});
const loading = ref(false);

function handleSubmit(e: Event) {
  loading.value = true;
  // allow native form submission to continue
}

const sectionRef = ref<HTMLElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);

let rafId: number;
let count = 0;
const RES = 100;

const colorA = { r: 3, g: 62, b: 33 }; // примерно #033e21
const colorB = { r: 13, g: 26, b: 11 }; // #0D1A0B

function initCanvas() {
  const section = sectionRef.value!;
  const canvas = canvasRef.value!;
  const ctx = canvas.getContext("2d")!;
  let widthPx!: number;
  let heightPx!: number;

  // при ресайзе пересоздаём размеры
  function resize() {
    // размер холста в точках шума
    canvas.width = RES;
    canvas.height = RES;

    // подгоняем CSS-ширину/высоту под секцию
    widthPx = section.clientWidth;
    heightPx = section.clientHeight;
    canvas.style.width = widthPx + "px";
    canvas.style.height = heightPx + "1000" + "px";
  }

  window.addEventListener("resize", resize);
  resize();

  // главный цикл
  function draw() {
    const imageData = ctx.createImageData(RES, RES);
    const data = imageData.data;
    const t = count * 0.02;

    for (let x = 0; x < RES; x++) {
      for (let y = 0; y < RES; y++) {
        const idx = 4 * (x + y * RES);
        const nx = Math.sin(x * 0.15 + t * 1.2);
        const ny = Math.sin(y * 0.15 + t * 1.7);
        let mix = (nx + ny) * 0.5 * 0.5 + 0.5;
        mix = Math.max(0, Math.min(1, mix));

        data[idx] = colorA.r * (1 - mix) + colorB.r * mix;
        data[idx + 1] = colorA.g * (1 - mix) + colorB.g * mix;
        data[idx + 2] = colorA.b * (1 - mix) + colorB.b * mix;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);
    count++;
    rafId = requestAnimationFrame(draw);
  }

  rafId = requestAnimationFrame(draw);
}

onMounted(() => {
  // ждем рендера
  nextTick().then(() => {
    initCanvas();
  });
});

onUnmounted(() => {
  cancelAnimationFrame(rafId);
  window.removeEventListener("resize", initCanvas);
});
</script>

<template>
  <div
    class="cursor-gradient translate-x-[90%]"
    :style="{
      '--mouseX': mouseX + 'px',
      '--mouseY': mouseY + 'px',
    }"
  ></div>

  <div
    ref="sectionRef"
    class="relative overflow-hidden flex flex-col rounded-t-[35px] sm:rounded-t-[60px]"
  >
    <canvas
      ref="canvasRef"
      class="absolute inset-0 w-full h-full block"
      style="z-index: 0"
    ></canvas>
    <section class="mt-28 sm:mt-32 max-w-[870px] m-auto container">
      <div>
        <div class="mt-10"></div>
        <div class="sm:mt-12 mt-10 blog relative z-50 mb-32">
          <BlogHeader
            :title="blog?.title ?? ''"
            :description="blog?.description ?? ''"
          />
          <ContentRenderer v-if="blog" :value="blog" />
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.blog {
  color: #d4d4d4;
  h2 {
    line-height: 120%;
    margin-top: 4rem;
    font-size: 35px;
    font-weight: 500;

    @media (max-width: 640px) {
      font-size: 30px;
      margin-top: 2rem;
    }
  }

  p {
    margin-top: 1rem;
    font-size: 18px;
    line-height: 155%;
    @media (max-width: 640px) {
      font-size: 17px;
    }
  }

  ul li {
    position: relative;
    font-size: 18px;
    line-height: 155%;
    margin-top: 1rem;
    padding-left: 20px;
    margin-left: 10px;
    @media (max-width: 640px) {
      font-size: 17px;
    }
    &:before {
      position: absolute;
      top: 8px;
      left: 0;
      background: #afafaf62;
      content: "";
      display: inline-block;
      width: 9px;
      border: 2px solid #348dff;
      height: 9px;
      border-radius: 100%;
    }
  }
  blockquote {
    border-radius: 20px;
    margin-top: 1rem;
    background: #d9ecff82;
    padding-right: 1.5rem;
    padding-left: 1.5rem;
    padding-top: 0.5rem;
    // color: #fff;
    padding-bottom: 1.25rem;

    p {
      font-size: 16px;
    }
  }
}
</style>
