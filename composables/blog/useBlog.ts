import { useAsyncData, useRoute } from "#app";

export interface BlogMeta {
  h1: string;
  p: string;
  link: string;
  mainImage: string;
  view: number;
}

export interface BlogDoc {
  path: string;
  meta: BlogMeta;
  /* …доп. поля CMS… */
}

/**
 * Получает текущий пост и 3 соседних.
 * Кэшируется Nuxt'ом по ключу route.path.
 */
// anywhere in *.d.ts  (или прямо сверху вашего composable, как временную меру)
declare function queryCollection<T = unknown>(
  collection: string
): {
  /** /blog → builder остаётся типизированным */
  path: (p: string) => ReturnType<typeof queryCollection<T>>;
  /** Возвращает массив объектов T */
  all: () => Promise<T[]>;
  /** Возвращает один объект T */
  first: () => Promise<T | null>;
};
export async function useBlog() {
  const route = useRoute();

  const { data: blog } = useAsyncData(`blog-${route.path}`, async () => {
    const item = queryCollection<BlogDoc>("blog").path(route.path).first();
    if (!item) {
      throw createError({
        statusCode: 404,
        statusMessage: "Статья не найдена",
      });
    }
    return item;
  });
  const { data: relatedPosts } = useAsyncData<BlogDoc[]>(
    `related-${route.path}`,
    () =>
      queryCollection<BlogDoc>("blog")
        .all()
        .then((items) =>
          items.filter((i) => i.path !== blog.value?.path).slice(0, 6)
        )
  );

  return { blog, relatedPosts };
}
