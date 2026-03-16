<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import { useWindowSize } from "@vueuse/core";
import * as THREE from "three";

/* --------------------------------------------------
   Refs & three.js baseline
-------------------------------------------------- */
const container = ref<HTMLDivElement | null>(null);

// Реактивно следим **только** за шириной. Из‑за скрытия/показа
// браузерных toolbar‑ов на мобилке height дёргается, а ширина – нет.
const { width } = useWindowSize();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

camera.position.z = 200;
renderer.setPixelRatio(window.devicePixelRatio);

let points: THREE.Points;

/* --------------------------------------------------
   Utils
-------------------------------------------------- */
function createCircleTexture(size = 64) {
  const cvs = document.createElement("canvas");
  cvs.width = cvs.height = size;
  const ctx = cvs.getContext("2d")!;
  const r = size / 2;
  const grad = ctx.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(1, "transparent");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(r, r, r, 0, Math.PI * 2);
  ctx.fill();
  return new THREE.CanvasTexture(cvs);
}

const circleTexture = createCircleTexture();

function buildPointCloud(count = 1_500, spread = 450) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[3 * i] = (Math.random() - 0.5) * spread;
    positions[3 * i + 1] = (Math.random() - 0.5) * spread;
    positions[3 * i + 2] = (Math.random() - 0.5) * spread;
  }
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 2,
    sizeAttenuation: true,
    map: circleTexture,
    transparent: true,
    alphaTest: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geometry, material);
}

/* --------------------------------------------------
   Resize sync – реагируем **только** на изменения ширины
   (orientation change). Высота, дёргающаяся при скролле, игнорируется.
-------------------------------------------------- */
function syncSize() {
  const h = window.innerHeight; // берём актуальную высоту однократно
  camera.aspect = width.value / h;
  camera.updateProjectionMatrix();
  renderer.setSize(width.value, h);
}

watch(width, syncSize, { immediate: true });

/* --------------------------------------------------
   Animation loop
-------------------------------------------------- */
const REACT_SENSITIVITY = 0.1;
const LERP_FACTOR = 0.02;
const pointer = { x: 0, y: 0 };

function handlePointerMove(e: PointerEvent | TouchEvent) {
  const cX = "touches" in e ? e.touches[0].clientX : e.clientX;
  const cY = "touches" in e ? e.touches[0].clientY : e.clientY;
  pointer.x = (cX / window.innerWidth - 0.5) * 2;
  pointer.y = -(cY / window.innerHeight - 0.5) * 2;
}

/* --------------------------------------------------
   1.  Константы “потока”
-------------------------------------------------- */
const FLOW_DIR = new THREE.Vector3(0, 0, 1); // направление (к +Z → «на зрителя»)
const FLOW_SPEED = 0.08; // скорость (единиц в кадр)
const FLOW_BOUNDS = 450; // тот же spread, что и при генерации

/* --------------------------------------------------
   2.  В анимационном цикле двигаем и заново -спауним частицы
-------------------------------------------------- */
function animate(time: number) {
  // — движение камеры оставляем, если нравится вращение сцены —
  const t = time * 0.00005;
  camera.position.x = Math.sin(t) * 200;
  camera.position.y = Math.cos(t) * 200;
  camera.lookAt(0, 0, 0);

  /* ---------- «речка звёзд» ---------- */
  const pos = points.geometry.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    // двигаем вершину вдоль вектора FLOW_DIR
    const z = pos.getZ(i) + FLOW_SPEED * FLOW_DIR.z;
    // если ушла за пределы, закидываем назад
    if (z > FLOW_BOUNDS / 2) {
      pos.setZ(i, -FLOW_BOUNDS / 2);
      // можно рандомно пересчитать X/Y, чтобы струя была «живой»
      pos.setX(i, (Math.random() - 0.5) * FLOW_BOUNDS);
      pos.setY(i, (Math.random() - 0.5) * FLOW_BOUNDS);
    } else {
      pos.setZ(i, z);
    }
  }
  pos.needsUpdate = true;
  /* ---------- конец «речки» ---------- */

  // лёгкая реакция на указатель (оставляем, если нужна)
  const targetX = pointer.y * REACT_SENSITIVITY;
  const targetY = pointer.x * REACT_SENSITIVITY;
  points.rotation.x += (targetX - points.rotation.x) * LERP_FACTOR;
  points.rotation.y += (targetY - points.rotation.y) * LERP_FACTOR;

  renderer.render(scene, camera);
}

/* --------------------------------------------------
   Lifecycle hooks
-------------------------------------------------- */
onMounted(() => {
  points = buildPointCloud();
  scene.add(points);

  if (container.value) container.value.appendChild(renderer.domElement);

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("touchmove", handlePointerMove, { passive: true });

  renderer.setAnimationLoop(animate);
});

onBeforeUnmount(() => {
  renderer.setAnimationLoop(null);
  window.removeEventListener("pointermove", handlePointerMove);
  window.removeEventListener("touchmove", handlePointerMove);

  renderer.dispose();
  points.geometry.dispose();
  (points.material as THREE.Material).dispose();
});
</script>
<template>
  <!-- Floating star‑field background (фиксирован, не пересчитываем высоту при скролле) -->
  <div
    ref="container"
    class="fixed inset-0 w-screen h-screen pointer-events-none -z-10 bg-gradient-to-b from-[#0c0022] to-[#0a0018]"
  ></div>
</template>
<style scoped lang="scss"></style>
