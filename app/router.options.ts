// app/router.options.ts
import type { RouterConfig } from '@nuxt/schema'

export default <RouterConfig>{
  scrollBehavior (to, _from, saved) {
    // восстановить, если браузер сохранил позицию («назад» / «вперёд»)
    if (saved) return saved

    // якорь вида #about
    if (to.hash) {
      return {
        el: to.hash,       // ищет элемент с таким id
        behavior: 'smooth'
      }
    }

    // дефолт — к началу страницы
    return { top: 0 }
  }
}