<script setup>
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let fadeVideoPlay;
const videoPlayer = ref("null");
const videoPlayerFull = ref("null");
const addClass = ref(true);

onMounted(() => {
  fadeVideoPlay = gsap.to(".fadeVideoPlay", {
    scrollTrigger: {
      trigger: ".fadeVideoPlayWrapper",
      start: "top bottom",
      end: "bottom top",
      toggleActions: "play pause",
      scrub: 1,
      onEnter: () => {
        // Включаем воспроизведение видео
        if (!document.fullscreenElement) {
          videoPlayer.value.play();
        }
      },
      onEnterBack: () => {
        // Включаем воспроизведение видео
        if (!document.fullscreenElement) {
          videoPlayer.value.play();
        }
      },
      onLeave: () => {
        if (!document.fullscreenElement) {
          // Останавливаем воспроизведение видео при выходе за пределы триггера
          videoPlayer.value.pause();
        }
      },
      onLeaveBack: () => {
        if (!document.fullscreenElement) {
          // Останавливаем воспроизведение видео при возвращении назад
          videoPlayer.value.pause();
        }
      },
    },
  });

  document.addEventListener("fullscreenchange", handleFullscreenChange);
  document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
});
onBeforeUnmount(() => {
  fadeVideoPlay.pause().kill();
});

const videoPlayerClick = () => {
  const videoPlayer = videoPlayerFull.value;

  if (videoPlayer.requestFullscreen) {
    videoPlayer.requestFullscreen();
  } else if (videoPlayer.webkitRequestFullscreen) {
    videoPlayer.webkitRequestFullscreen(); // Вендорный префикс для Safari
  }

  videoPlayer.currentTime = 0;
  videoPlayer.play();
  videoPlayer.muted = false;
  addClass.value = false;
};

const handleFullscreenChange = () => {
  const videoPlayer = videoPlayerFull.value;
  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    videoPlayer.currentTime = 0;
    videoPlayer.pause();
    addClass.value = true;
  }
};
</script>

<template>
  <section class="">
    <div class="fadeVideoPlayWrapper relative h-full cursor-pointer">
      <div
        class="bg-black rounded-[10px] absolute left-0 top-0 w-full h-full z-10 opacity-70 pointer-events-none"
      ></div>
      <video
        preload="none"
        @click="videoPlayerClick"
        ref="videoPlayer"
        class="rounded-[10px] fadeVideoPlay object-cover h-full w-full cursor-pointe videoSet"
        :class="addClass == true ? 'active' : ''"
        loop
        muted
        playsinline
        src="/img/events/limitless-defi/preloader.mp4"
      ></video>
      <video
        preload="none"
        ref="videoPlayerFull"
        class="fadeVideoPlay object-contain w-auto cursor-pointe absolute -z-10 top-0 left-0"
        src="/img/events/limitless-defi/03.mp4"
      ></video>
      <ButtonsPlay
        class="transition-[0.5s] flex whitespace-nowrap absolute left-[50%] top-[50%] translate-x-[-50%] z-30 translate-y-[-50%] pointer-events-none"
      >
        <div
          class="btn relative z-10 text-white flex justify-center mt-6 rounded-[30px] hover:text-black hover:bg-black border-white border py-3 px-10"
        >
          <span class="btn__text mins uppercase"> Play video</span>
        </div>
      </ButtonsPlay>
    </div>
  </section>
</template>

<style scoped>
.circle {
  animation: play-video 6.5s linear 0s infinite running;
}

.fadeVideoPlay.active {
  opacity: 100%;
}
@keyframes play-video {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
