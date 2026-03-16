<!-- components/Gallery.vue -->
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import JSZip from "jszip";
import { saveAs } from "file-saver";
const { t } = useI18n();

/** props
 *  • base  – папка без завершающего “/”
 *  • count – количество файлов (01.jpeg … n.jpeg)
 */
const props = defineProps<{ base: string; count: number | string }>();

/* ---------- массив всех путей ---------- */
const images = computed(() =>
  Array.from(
    { length: Number(props.count) },
    (_, i) => `${props.base}/${String(i + 1).padStart(2, "0")}.jpeg`
  )
);

/* ---------- показать все / часть ---------- */
const showAll = ref(false);
const preloadCount = 8;
const visibleImages = computed(() =>
  showAll.value ? images.value : images.value.slice(0, preloadCount)
);

/* ---------- лайт-бокс ---------- */
const openIdx = ref<number | null>(null);
const open = (idx: number) => (openIdx.value = idx);
const close = () => (openIdx.value = null);
const next = () => (openIdx.value = (openIdx.value! + 1) % images.value.length);
const prev = () =>
  (openIdx.value =
    (openIdx.value! + images.value.length - 1) % images.value.length);

/* ---------- клавиши Esc / ← / → ---------- */
function onKey(e: KeyboardEvent) {
  if (openIdx.value === null) return;
  if (e.key === "Escape") close();
  else if (e.key === "ArrowRight") next();
  else if (e.key === "ArrowLeft") prev();
}
onMounted(() => window.addEventListener("keydown", onKey));
onUnmounted(() => window.removeEventListener("keydown", onKey));

/* ---------- скачать текущее фото ---------- */
function downloadCurrent() {
  if (openIdx.value === null) return;
  const src = images.value[openIdx.value];
  const filename = src.split("/").pop() ?? "photo.jpeg";
  const link = document.createElement("a");
  link.href = src;
  link.download = filename;
  link.click();
}

/* ---------- скачать всё архивом ---------- */
const zipping = ref(false);
async function downloadAll() {
  if (zipping.value) return;
  zipping.value = true;
  try {
    const zip = new JSZip();
    for (const src of images.value) {
      const resp = await fetch(src);
      zip.file(src.split("/").pop()!, await resp.blob());
    }
    const blob = await zip.generateAsync({ type: "blob" });
    const folder = props.base.split("/").pop() || `gallery-${Date.now()}`;
    saveAs(blob, `${folder}.zip`);
  } finally {
    zipping.value = false;
  }
}
</script>

<template>
  <!-- Сетка превью -->
  <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 my-8">
    <img
      v-for="(src, idx) in visibleImages"
      :key="idx"
      :src="src"
      :alt="`Photo ${idx + 1}`"
      width="600"
      height="400"
      loading="lazy"
      class="w-full h-[300px] sm:h-[350px] object-cover rounded-lg shadow-md cursor-pointer transition hover:scale-105"
      @click="open(idx)"
    />
  </div>

  <!-- Кнопки под галереей -->
  <div class="flex flex-wrap justify-center gap-4 mb-8">
    <button
      v-if="images.length > preloadCount"
      @click="showAll = !showAll"
      class="border border-white/35 rounded-[10px] pt-3.5 pb-3 px-8 text-white transition hover:bg-white/10"
    >
      {{ showAll ? t("testimonials.showLess") : t("testimonials.showMore") }}
    </button>

    <button
      :disabled="zipping"
      @click="downloadAll"
      class="border border-white/35 rounded-[10px] pt-3.5 pb-3 px-8 text-white transition hover:bg-white/10 disabled:opacity-50"
    >
      {{ zipping ? t("common.zipping") : t("common.downloadAll") }}
    </button>
  </div>

  <!-- Лайт-бокс -->
  <transition name="fade">
    <div
      v-if="openIdx !== null"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      @click.self="close"
    >
      <!-- стрелки -->
      <button
        @click.stop="prev"
        class="absolute left-4 md:left-8 text-white text-4xl select-none"
      >
        &lsaquo;
      </button>

      <img
        :src="images[openIdx]"
        :alt="`Photo ${openIdx + 1}`"
        class="max-h-[90vh] max-w-[90vw] rounded-lg shadow-xl object-contain"
      />

      <button
        @click.stop="next"
        class="absolute right-4 md:right-8 text-white text-4xl select-none"
      >
        &rsaquo;
      </button>

      <!-- скачать текущее -->
      <button
        @click.stop="downloadCurrent"
        class="absolute bottom-4 left-1/2 -translate-x-1/2 border border-white/35 rounded-[10px] px-6 py-2 text-base text-white backdrop-blur-sm hover:bg-white/10"
      >
        {{ t("common.download") }}
      </button>

      <!-- закрыть -->
      <button
        @click.stop="close"
        class="absolute top-4 right-4 text-white text-3xl font-bold"
      >
        &times;
      </button>
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
