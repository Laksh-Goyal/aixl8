export const useIsheaderBurgerStore = defineStore("headerBurger", {
  state: () => ({
    isOpening: true,
  }),
  actions: {
    set(data: boolean) {
      this.$patch({ isOpening: data });
    },
  },
});
