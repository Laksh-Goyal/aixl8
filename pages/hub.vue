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

function goToMembership() {
  window.location.href = "/accelerator#membership";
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

    <div
      class="min-h-screen pt-32 pb-16 flex flex-col bg-[#0e1a0c] text-white font-sans selection:bg-sky-600/50"
    >
        <section class="relative z-[100] overflow-hidden">
          <div class="relative container mx-auto">
            <div class="mx-auto lg:grid lg:grid-cols-12">
              <div
                class="sm:px-6 pt-10 pb-24 sm:pb-32 lg:col-span-7 lg:px-0 lg:pt-40 lg:pb-48 xl:col-span-6"
              >
                <div class="mx-auto max-w-lg lg:mx-0">
                  <h1
                    class="sm:mt-24 text-[45px] leading-[110%] sm:leading-[110%] text-white max-w-5xl inline-block text-5xl sm:text-[75px] font-medium"
                  >
                    The Hub Features: Built for Builders
                  </h1>
                  <p
                    class="mt-8 text-gray-200 MonaspaceNeo font-[300] text-base sm:text-lg"
                  >
                    Every corner of AiXL8 is designed with innovators in mind.
                    From state-of-the-art coworking spaces to private meeting
                    rooms and collaborative lounges, our hub gives you the
                    perfect environment to focus, connect, and grow your vision
                    into reality.
                  </p>
                  <div class="mt-2 flex items-center gap-x-6">
                    <Button
                      @click.prevent="goToMembership"
                      class="MonaspaceNeo font-medium mt-10 bg-white text-black px-16"
                      >Apply Now</Button
                    >
                  </div>
                </div>
              </div>
              <div
                class="relative lg:col-span-5 lg:-mr-8 xl:absolute xl:inset-0 xl:left-1/2 xl:mr-0"
              >
                <img
                  class="aspect-3/2 sm:w-full h-[300px] w-full sm:w-[90%] sm:m-0 m-auto rounded-xl lg:rounded-tl-xl lg:rounded-bl-xl bg-gray-50 object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                  src="/img/home/p/01.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </section>

        <section id="community" class="overflow-hidden pb-32 relative z-[100]">
          <div class="mx-auto container px-12 lg:flex">
            <div
              class="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 lg:mx-0 lg:max-w-full lg:min-w-full lg:flex-none lg:gap-y-8"
            >
              <div class="lg:col-end-1 lg:w-full lg:max-w-[600px] lg:pb-8">
                <h2
                  class="text-[55px] max-w-[600px] leading-[110%] sm:leading-[110%] text-white sm:text-[95px] font-medium"
                >
                  Our People & Community
                </h2>
                <p class="mt-6 text-base lg:text-lg MonaspaceNeo font-[300]">
                  AiXL8 unites founders, innovators, and investors shaping the
                  future of AI. Here, connections spark ideas and partnerships
                  that drive real impact.
                </p>
                <ul
                  class="mt-6 space-y-3 text-base lg:text-lg MonaspaceNeo font-[300] list-disc list-inside"
                >
                  <li>
                    <strong>Private Investor Coffee</strong> — monthly
                    networking with capital access.
                  </li>
                  <li>
                    <strong>Diplomat Business Club</strong> — meet global
                    leaders.
                  </li>
                  <li>
                    <strong>Capital Club</strong> — elite partnerships and
                    insights.
                  </li>
                  <li>
                    <strong>Game of Kings</strong> — strategy meets AI
                    innovation.
                  </li>
                </ul>
                <div class="mt-10 flex">
                  <Button
                    @click.prevent="goToMembership"
                    class="MonaspaceNeo font-medium mt-10 bg-white text-black px-16"
                  >
                    Join the Community
                  </Button>
                </div>
              </div>
              <div
                class="flex flex-wrap items-start justify-end gap-6 sm:gap-8 lg:contents"
              >
                <div
                  class="w-0 flex-auto lg:ml-auto lg:w-auto lg:flex-none lg:self-end"
                >
                  <img
                    src="/img/home/p/02.jpg"
                    alt=""
                    class="max-w-full w-148 rounded-2xl bg-gray-50 object-cover"
                  />
                </div>
                <div
                  class="contents lg:col-span-2 lg:col-end-2 lg:ml-auto lg:flex lg:w-148 lg:items-start lg:justify-end lg:gap-x-8"
                >
                  <div
                    class="order-first flex w-[50%] sm:w-64 flex-none justify-end self-end lg:w-auto"
                  >
                    <img
                      src="/img/home/p/03.jpg"
                      alt=""
                      class="sm:aspect-4/3 w-[24rem] max-w-full flex-none rounded-2xl bg-gray-50 object-cover"
                    />
                  </div>
                  <div
                    class="flex w-96 flex-auto justify-end max-w-full lg:flex-none"
                  >
                    <img
                      src="/img/home/p/04.jpg"
                      alt=""
                      class="aspect-7/5 w-132 max-w-full flex-none rounded-2xl bg-gray-50 object-cover"
                    />
                  </div>
                  <div
                    class="hidden sm:block sm:w-0 sm:flex-auto lg:w-auto lg:flex-none"
                  >
                    <img
                      src="/img/home/p/05.jpg"
                      alt=""
                      class="aspect-4/3 w-[24rem] max-w-full rounded-2xl bg-gray-50 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div id="partnerships" class="pb-24 sm:pb-32">
          <div class="container mx-auto">
            <div
              class="grid relative z-[100] grid-cols-1 items-center gap-x-8 gap-y-16 lg:grid-cols-2"
            >
              <div class="mx-auto w-full max-w-xl lg:mx-0">
                <h2
                  class="mt-24 text-[45px] leading-[110%] sm:leading-[110%] text-white max-w-5xl inline-block text-5xl sm:text-[75px] font-medium"
                >
                  Trusted by the Most Innovative Teams
                </h2>
                <p
                  class="mt-6 text-gray-200 text-base lg:text-lg MonaspaceNeo font-[300]"
                >
                  We partner with forward-thinking founders, scaling startups,
                  and leading enterprises to create a collaborative environment
                  where groundbreaking ideas turn into market-leading products.
                </p>
                <div class="mt-8 flex items-center gap-x-6">
                  <Button
                    @click.prevent="goToMembership"
                    class="mt-10 bg-white text-black px-16"
                    >Work With Us</Button
                  >
                </div>
              </div>
              <div
                class="mx-auto grid w-full max-w-xl grid-cols-2 items-center gap-y-12 sm:gap-y-14 lg:mx-0 lg:max-w-none lg:pl-8"
              >
               
                <img
                  class="max-w-[170px] w-full m-auto object-contain object-left"
                  src="/img/home/l2.png"
                />
                <img
                  class="max-w-[190px] w-full m-auto object-contain object-left"
                  src="/img/home/l3.png"
                />
                <img
                  class="max-w-[190px] w-full m-auto object-contain object-left"
                  src="/img/home/l4.png"
                />
              </div>
            </div>
          </div>
        </div>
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
