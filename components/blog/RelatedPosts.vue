<script lang="ts" setup>
import type { BlogDoc } from "@/composables/blog/useBlog";
defineProps<{ posts: BlogDoc[] }>();
</script>

<template>
  <section v-if="posts.length" class="pt-8 lg:pt-16">
    <h2 class="text-[23px] lg:text-[40px] font-semibold">Похожие статьи</h2>

    <ul class="flex flex-wrap sm:-mx-4">
      <li
        v-for="post in posts"
        :key="post.path"
        class="sm:w-1/2 mt-4 sm:mt-8 sm:px-4"
      >
        <NuxtLink
          :to="post.path"
          class="block bg-white rounded-[20px] overflow-hidden h-full hover:shadow-lg transition"
        >
          <img
            :src="`/img/blog/${post.meta.link}/${post.meta.mainImage}`"
            :alt="post.meta.h1"
            class="w-full h-[180px] object-cover"
          />
          <div class="p-4 space-y-2">
            <h3 class="text-xl font-semibold leading-snug">
              {{ post.meta.h1 }}
            </h3>
            <p class="text-md font-medium text-[#777]">
              {{ post.meta.p.slice(0, 100) }}…
            </p>
            <span class="inline-block text-blue-600 font-medium">
              Читать →
            </span>
          </div>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>
