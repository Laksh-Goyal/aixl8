<script setup>
const points = reactive([
  {
    id: "spain",
    title: "spain",
    dotClass: "top-[35%] left-[42%] sm:top-[35%] sm:left-[42%] lg:left-[45%]",
    items: {
      address: "Calle Maria Parodi, 36 bajo 03181 Torrevieja",
    },
  },
  {
    id: "moscow",
    title: "Moscow",
    dotClass:
      "top-[15%] left-[58%] sm:top-[22%] sm:left-[55%] lg:top-[24%] lg:left-[57%]",
    items: {
      address: "Moscow, Vasilisa Kozhina str., 1, room 15/7",
    },
  },
  {
    id: "germany",
    title: "Germany",
    dotClass:
      "top-[21%] left-[44%] sm:top-[26%] sm:left-[43%] lg:left-[48%] lg:top-[27%]",
    items: {
      address: "Ludwig-Erhard-Strasse 2,41556 Kaarst",
    },
  },
  {
    id: "dubai",
    title: "Dubai",
    dotClass:
      "top-[45%] left-[58%] sm:top-[46%] sm:left-[61%] lg:left-[58%] lg:top-[47%]",
    items: {
      phone: "+971 4 572 4036, +971 4 837 0700",
      email: "info@enlightenedminds.io",
      address:
        "Metropolis Tower,Offices 1501,1502,1503, Business Bay, Dubai, UAE",
    },
  },
  {
    id: "georgia",
    title: "Georgia",

    dotClass:
      "top-[30%] left-[55%] sm:top-[33%] sm:left-[55%] lg:left-[54%] lg:top-[35%]",
    items: {
      phone: "",
      email: "",
      address: "12 N. Baratashvili st. Tbilisi, Georgia",
    },
  },
]);

const activePointId = ref(null);

const setActivePointId = (id) => {
  activePointId.value = id;
};

const clearActivePointId = () => {
  activePointId.value = null;
};
</script>
<template>
  <section>
    <div class="plr">
      <div class="sm:text-center mb-20 mt-20 sm:mt-32">
        <h2 class="text-white medt">GLOBAL FOOTPRINT</h2>
      </div>

      <div class="relative mapWrap flex align-center justify-center">
        <img
          src="@/assets/img/map.svg"
          alt="Map with our locations"
          class="max-w-full sm:mt-0 mt-5 opacity-80"
        />

        <div v-for="point in points" :key="point">
          <div
            class="absolute flex flex-col items-center cursor-pointer"
            :class="[point.dotClass]"
          >
            <div
              class="sm:text-[15px] uppercase text-center text-[10px] text-white"
            >
              {{ point.title }}
            </div>
            <div
              class="pointMap title h-[15px] w-[15px] sm:h-[20px] sm:w-[20px] bg-white rounded-[100%] cursor-pointer"
              @mouseover="setActivePointId(point.id)"
              @mouseleave="clearActivePointId"
            ></div>
          </div>

          <div
            class="absolute bottom-[-50px] text-white sm:bottom-[35px] left-[0px] sub max-w-[300px]"
            v-if="activePointId === point.id"
          >
            <h3 class="text-[17px] sm:text-[25px]">Office Contacts</h3>
            <ul class="dot-list mt-5 text-[8px] text-white">
              <li
                v-if="point.items.phone"
                class="leading-tight py-1 text-[15px] sm:text-[17px]"
              >
                <a href="">{{ point.items.phone }}</a>
              </li>
              <li
                v-if="point.items.email"
                class="leading-tight py-1 text-[15px] sm:text-[17px]"
              >
                <a href="">{{ point.items.email }}</a>
              </li>
              <li
                v-if="point.items.address"
                class="leading-tight py-1 text-[15px] sm:text-[17px]"
              >
                <a href="">{{ point.items.address }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped></style>
