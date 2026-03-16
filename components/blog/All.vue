<script lang="ts" setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const { t, locale } = useI18n();
const { data: blog } = useAsyncData(
  () => `blog-${locale.value}`,
  () => {
    const prefix = `/${locale.value}/blog/%`;
    return queryCollection("blog").where("path", "LIKE", prefix).all();
  }
);
</script>

<template>
  <section
    id="blog"
    v-if="blog?.length"
    class="container mx-auto relative z-[100]"
  >
    <div class="max-w-full lg:m-auto py-20">
      <div class="">
        <h2
          class="text-[55px] max-w-[1000px] leading-[110%] sm:leading-[110%] text-white sm:text-[95px] font-medium"
        >
          Latest from Our Blog
        </h2>

        <p
          v-gsap.whenVisible.from="{ autoAlpha: 0 }"
          class="mt-6 max-w-[600px] mb-10 text-lg text-base lg:text-lg MonaspaceNeo font-[300]"
        >
          Fresh insights, success stories, and practical tips from the
          entrepreneurs, investors, and innovators driving AiXL8.
        </p>

        <Swiper
          :slides-per-view="1"
          :space-between="20"
          :breakpoints="{
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }"
          class="mt-12"
        >
          <SwiperSlide v-for="(post, i) in blog" :key="post.path">
            <a
              :href="post.path"
              class="block p-6 border border-white/10 rounded-xl transition"
            >
              <img
                class="max-h-[350px] w-full object-cover object-top rounded-2xl"
                :src="`${post.meta.img}/01.jpeg`"
                alt=""
              />
              <div class="flex items-center gap-2 mb-4 mt-3">
                <span class="sm:text-lg leading-8 text-[#A1A1AA]">
                  {{ post.title }}
                </span>
              </div>
              <!-- Можно добавить краткий текст или дату -->
            </a>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
/* Можно подправить стили пагинации или стрелок, если нужно */
</style>
