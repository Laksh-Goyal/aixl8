<script lang="ts" setup>
import { useIsheaderBurgerStore } from "~/stores/headerBurger.store";
import { socialMedia } from "~/components/data/socialMedia";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

const { t, locale, availableLocales, locales } = useI18n();

watch(
  locale,
  (newLocale) => {
    useHead({
      htmlAttrs: {
        lang: newLocale,
        dir: newLocale === "ar" ? "rtl" : "ltr",
      },
    });
  },
  { immediate: true }
);

const router = useRouter();
const route = useRoute();

function goTo(menuItem: { url: string }) {
  const url = menuItem.url;
  const root = locale.value === "en" ? "/" : `/${locale.value}`;

  if (url.startsWith("#")) {
    if (route.path === root) {
      document.querySelector(url)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push({ path: root, hash: url });
    }
  } else {
    // Normal routing to an absolute or relative path
    const destination = locale.value === "en" ? url : `/${locale.value}${url}`;
    router.push(destination);
  }
  
  if (window.matchMedia("(max-width: 1023px)").matches) {
    toggleMenu();
  }
}
const isOpenRef = ref(false);
const isOpenStore = useIsheaderBurgerStore();

const toggleMenu = () => {
  isOpenStore.isOpening = !isOpenStore.isOpening;

  isOpenRef.value = !isOpenRef.value;
};

const menuLiRefs = ref([]);
const hiddenState = () => ({
  list: ["opacity-0", "pointer-events-none", "h-0"],
  arrow: "rotate-0",
});

const MENURef = reactive([
  { id: "1", name: "AIXL8.media", url: "/media", class: hiddenState() },
  { id: "2", name: "News", url: "/news", class: hiddenState() },
  { id: "3", name: "R&D", url: "/r-and-d", class: hiddenState() },
  { id: "4", name: "Accelerator", url: "/accelerator", class: hiddenState() },
  { id: "5", name: "The Hub", url: "/hub", class: hiddenState() },
  { id: "6", name: "AI Academy", url: "/academy", class: hiddenState() },
  { id: "7", name: "About Us", url: "/about", class: hiddenState() },
]);

const mouseOverMenu = (menuItem) => {
  if (window.matchMedia("(min-width: 1024px)").matches) {
    MENURef.forEach((t) => {
      t.class.list = ["opacity-0", "pointer-events-none", "h-0"];
      t.class.arrow = "rotate-0";
    });
    if (menuItem.class.list[0] === "opacity-0") {
      menuItem.class.list = ["opacity-1", "pointer-events-auto", "h-auto"];
      menuItem.class.arrow = "rotate-[180deg]";
    }
  }
};

const clickMenu = (menuItem) => {
  if (menuItem.class.list[0] === "opacity-0") {
    MENURef.forEach((t) => {
      t.class.list = ["opacity-0", "pointer-events-none", "h-0"];
      t.class.arrow = "rotate-0";
    });
    menuItem.class.list = ["opacity-1", "pointer-events-auto", "h-auto"];
    menuItem.class.arrow = "rotate-[180deg]";
  } else {
    menuItem.class.list = ["opacity-0", "pointer-events-none", "h-0"];
    menuItem.class.arrow = "rotate-0";
  }
};

const mouseLeaveHeader = () => {
  MENURef.forEach((t) => {
    t.class.list = ["opacity-0", "pointer-events-none", "h-0"];
    t.class.arrow = "rotate-0";
  });
};

const closeMenuDrop = (event) => {
  if (!menuLiRefs.value.some((li) => li.contains(event.target))) {
    MENURef.filter(
      (t) => (
        (t.class.list = ["opacity-0", "pointer-events-none", "h-0"]),
        (t.class.arrow = "rotate-0")
      )
    );
  }
};

const chunkedMenuItems = computed(() => {
  return MENURef.map((menu) => {
    if (menu.inside) {
      return menu.inside.name.reduce((resultArray, item, index) => {
        const chunkIndex = Math.floor(index / 3);
        if (!resultArray[chunkIndex]) {
          resultArray[chunkIndex] = []; // start a new chunk
        }
        resultArray[chunkIndex].push({
          name: item,
          url: menu.inside.url[index], // Accessing corresponding URL
        });
        return resultArray;
      }, []);
    }
  });
});

const isOpen = ref(false);
</script>
<template>
  <header
    @click="closeMenuDrop"
    @mouseleave="mouseLeaveHeader"
    class="text-white py-2 absolute left-0 top-0 w-full z-[150] transition duration-500 border-b bg-white border-white/10"
  >
    <div class="mx-auto justify-between flex container items-center">
      <!-- Логотип -->
      <a href="/" class="font-bold relative z-[30] flex items-center">
        <img
          class="mx-auto max-w-[110px] lg:max-w-[140px] h-[80px] mr-5"
          src="/img/home/logoblack.svg"
          alt="AiXL8 logo"
        />
      </a>

      <!-- Меню -->
      <nav
        :class="{ hidden: !isOpenRef }"
        class="lg:pl-10 z-[10] lg:block bg-white lg:bg-transparent left-0 top-0 h-[100vh] w-full lg:h-auto lg:w-auto lg:static absolute"
      >
        <ul
          class="flex lg:justify-start justify-center lg:flex-row flex-col lg:space-x-6 h-full px-[2rem] lg:px-0"
        >
          <li
            ref="menuLiRefs"
            class="lg:py-0 py-4 font-light"
            v-for="(menuItem, index) in MENURef"
            :key="menuItem.id"
          >
            <div
              class="text-[25px] text-black lg:text-[17px] cursor-pointer uppercase"
              @mouseover="mouseOverMenu(menuItem)"
              @click.prevent="goTo(menuItem)"
            >
              <span v-if="menuItem.inside">{{ menuItem.name }}</span>
              <a v-else-if="!menuItem.inside" :href="menuItem.url">{{
                menuItem.name
              }}</a>
              <span v-if="menuItem.inside" class="inline-block lg:hidden">
                <Icon
                  :class="menuItem.class.arrow"
                  class="transition-all duration-[0.4s]"
                  name="material-symbols:keyboard-arrow-down"
              /></span>

              <div
                v-if="menuItem.inside"
                :class="menuItem.class.list"
                class="lg:bg-[#111345bd] w-full lg:absolute left-0 top-[100%] lg:flex lg:py-8 lg:pl-[20%]"
              >
                <div class="text-[20px] mr-10 self-center hidden lg:block">
                  {{ menuItem.name }}
                </div>
                <ul
                  v-for="(chunk, chunkIndex) in chunkedMenuItems[index]"
                  :key="chunkIndex"
                  class="lg:border-x border-[#3c3e5e] lg:px-8 lg:py-5 py-0 relative -top-1"
                >
                  <li
                    v-for="menuItemInside in chunk"
                    :key="menuItemInside"
                    class="lg:py-2"
                  >
                    <a
                      class="text-[15px] lg:text-[15px] cursor-pointer uppercase"
                      :href="menuItemInside.url"
                      >{{ menuItemInside.name }}</a
                    >
                  </li>
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </nav>

      <div class="flex items-center">
        <div class="flex items-center sm:w-[160px] mr-3">
          <ul class="flex">
            <li class="mr-2 sm:mr-4">
              <a class="socialBtn" target="_blank" :href="socialMedia.telegram">
                <svg
                  class="w-full max-w-[50px]"
                  viewBox="0 0 50 50"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    class="fill-transparent"
                    x="0.5"
                    y="0.5"
                    width="49"
                    height="49"
                    rx="24.5"
                    stroke="black"
                    stroke-opacity="0.2"
                  />
                  <path
                    d="M29.92 18.0921L15.7471 23.7942C14.7799 24.1995 14.7855 24.7624 15.5696 25.0135L19.2084 26.1978L27.6274 20.6558C28.0255 20.4031 28.3892 20.539 28.0903 20.8159L21.2692 27.2386H21.2676L21.2692 27.2394L21.0182 31.1526C21.3859 31.1526 21.5482 30.9766 21.7544 30.769L23.5218 28.9758L27.1982 31.809C27.876 32.1984 28.3628 31.9983 28.5315 31.1543L30.9448 19.288C31.1918 18.2547 30.5667 17.7868 29.92 18.0921Z"
                    fill="black"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a :href="socialMedia.whatsapp" target="_blank" class="socialBtn">
                <svg
                  class="w-full max-w-[50px]"
                  viewBox="0 0 50 50"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    class="fill-transparent"
                    x="0.5"
                    y="0.5"
                    width="49"
                    height="49"
                    rx="24.5"
                    stroke="black"
                    stroke-opacity="0.2"
                  />
                  <path
                    d="M25 17C29.4184 17 33 20.5816 33 25C33 29.4184 29.4184 33 25 33C23.5862 33.0023 22.1973 32.6281 20.976 31.916L17.0032 33L18.0848 29.0256C17.3721 27.8039 16.9976 26.4144 17 25C17 20.5816 20.5816 17 25 17ZM22.2736 21.24L22.1136 21.2464C22.01 21.2527 21.9088 21.2799 21.816 21.3264C21.7292 21.3755 21.65 21.437 21.5808 21.5088C21.4848 21.5992 21.4304 21.6776 21.372 21.7536C21.0761 22.1383 20.9168 22.6106 20.9192 23.096C20.9208 23.488 21.0232 23.8696 21.1832 24.2264C21.5104 24.948 22.0488 25.712 22.7592 26.42C22.9304 26.5904 23.0984 26.7616 23.2792 26.9208C24.1619 27.698 25.2138 28.2584 26.3512 28.5576L26.8056 28.6272C26.9536 28.6352 27.1016 28.624 27.2504 28.6168C27.4834 28.6048 27.7109 28.5417 27.9168 28.432C28.0216 28.378 28.1238 28.3193 28.2232 28.256C28.2232 28.256 28.2576 28.2336 28.3232 28.184C28.4312 28.104 28.4976 28.0472 28.5872 27.9536C28.6536 27.8848 28.7112 27.804 28.7552 27.712C28.8176 27.5816 28.88 27.3328 28.9056 27.1256C28.9248 26.9672 28.9192 26.8808 28.9168 26.8272C28.9136 26.7416 28.8424 26.6528 28.7648 26.6152L28.2992 26.4064C28.2992 26.4064 27.6032 26.1032 27.1776 25.9096C27.1331 25.8901 27.0853 25.879 27.0368 25.8768C26.9821 25.8712 26.9268 25.8773 26.8746 25.8949C26.8224 25.9124 26.7746 25.9409 26.7344 25.9784C26.7304 25.9768 26.6768 26.0224 26.0984 26.7232C26.0652 26.7678 26.0195 26.8015 25.967 26.82C25.9146 26.8386 25.8579 26.8411 25.804 26.8272C25.7519 26.8132 25.7008 26.7956 25.6512 26.7744C25.552 26.7328 25.5176 26.7168 25.4496 26.688C24.9905 26.4876 24.5654 26.2169 24.1896 25.8856C24.0888 25.7976 23.9952 25.7016 23.8992 25.6088C23.5845 25.3074 23.3102 24.9664 23.0832 24.5944L23.036 24.5184C23.0021 24.4673 22.9747 24.4122 22.9544 24.3544C22.924 24.2368 23.0032 24.1424 23.0032 24.1424C23.0032 24.1424 23.1976 23.9296 23.288 23.8144C23.376 23.7024 23.4504 23.5936 23.4984 23.516C23.5928 23.364 23.6224 23.208 23.5728 23.0872C23.3488 22.54 23.1168 21.9952 22.8784 21.4544C22.8312 21.3472 22.6912 21.2704 22.564 21.2552C22.5208 21.2504 22.4776 21.2456 22.4344 21.2424C22.327 21.2371 22.2193 21.2381 22.112 21.2456L22.2736 21.24Z"
                    fill="black"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </div>

        <!-- <div class="relative inline-block text-left">
          <button
            @click="isOpen = !isOpen"
            class="inline-flex items-center justify-center w-full rounded-md bg-transparent px-3 py-2 text-sm font-medium text-black hover:text-black/80 focus:outline-none"
          >
            {{ locale.toUpperCase() }}
            <svg
              class="mx-2 h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          <div
            v-if="isOpen"
            class="absolute font-medium right-0 mt-2 w-32 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-50"
          >
            <div class="py-1">
              <a
                :href="`/${lang.code}${route.path.replace(
                  /^\/(en|ru|ar)/,
                  ''
                )}`"
                v-for="lang in locales"
                :key="lang.code"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {{ lang.code.toUpperCase() }}
              </a>
            </div>
          </div>
        </div> -->

        <label
          for="check"
          class="min-w-[28px] lg:hidden font-bold relative z-[30]"
        >
          <input type="checkbox" id="check" @click="toggleMenu" />
          <span
            v-for="item in 3"
            :key="item"
            class="h-[2px] mt-[6.6px] w-[100%] bg-black burger-line z-[100]"
          ></span>
        </label>
      </div>
    </div>
  </header>
</template>

<style>
label .burger-line {
  display: flex;
  flex-direction: column;

  cursor: pointer;
}

label .burger-line {
  background: black;
  border-radius: 10px;
  transition: 0.4s;
}

.burger-line:nth-of-type(1) {
  width: 60%;
}

.burger-line:nth-of-type(2) {
  width: 100%;
}

.burger-line:nth-of-type(3) {
  width: 80%;
}

input[type="checkbox"] {
  display: none;
}

input[type="checkbox"]:checked ~ .burger-line:nth-of-type(1) {
  transform-origin: bottom;
  transform: rotatez(45deg) translate(-1px, -1px);
  width: 60%;
}

input[type="checkbox"]:checked ~ .burger-line:nth-of-type(2) {
  transform-origin: top;
  transform: rotatez(-45deg) translate(-1px, -2px);
  width: 140%;
}

input[type="checkbox"]:checked ~ .burger-line:nth-of-type(3) {
  transform-origin: bottom;
  width: 60%;
  transform: translate(17px, -1px) rotatez(45deg);
}
</style>
