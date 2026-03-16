// useAuthForm.ts
export function useAuthForm(schema: z.ZodTypeAny) {
  const addActiveClass = (event: FocusEvent) => {
    const target = event.target as HTMLInputElement;
    target.parentElement?.classList.add("active");
  };

  const removeActiveClass = (event: FocusEvent) => {
    const target = event.target as HTMLInputElement;
    if (!target.value) {
      target.parentElement?.classList.remove("active");
    }
  };

  return {
    addActiveClass,
    removeActiveClass,
  };
}
