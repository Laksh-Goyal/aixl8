<script setup lang="ts">
const office = {
  imageUrl: "/path/to/office-photo.jpg", // Замените на реальный путь к фото
  lines: ["21st Floor, Court Tower,", "Business Bay, Dubai, UAE"],
};
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="border-t border-white/10 bg-[black] relative z-[100]">
    <div class="mx-auto container  py-6  text-gray-400">
      <div
        class="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
      >
        <!-- Блок с фото и адресом -->
        <div class="flex items-center space-x-4">
          <a href="/" class="font-bold relative z-[30] flex items-center">
          <img class="mx-auto max-w-[200px]" src="/assets/img/home/logo.svg" alt="AiXL8 logo" />
          </a>

        </div>
        <!-- Права -->
        <p class="text-sm  md:text-right">
          &copy; {{ currentYear }} Enlightened Minds. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Добавьте стили при необходимости */
</style>
