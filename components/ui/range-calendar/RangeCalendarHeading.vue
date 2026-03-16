<script lang="ts" setup>
import { cn } from "@/lib/utils";
import {
  RangeCalendarHeading,
  type RangeCalendarHeadingProps,
  useForwardProps,
} from "radix-vue";
import { computed, type HTMLAttributes } from "vue";

// Словарь для перевода месяцев
const MONTHS_RU: Record<string, string> = {
  January: "Январь",
  February: "Февраль",
  March: "Март",
  April: "Апрель",
  May: "Май",
  June: "Июнь",
  July: "Июль",
  August: "Август",
  September: "Сентябрь",
  October: "Октябрь",
  November: "Ноябрь",
  December: "Декабрь",
};

// Функция, которая разбирает заголовок и переводит месяцы
function localizeHeading(headingValue: string): string {
  // Часто формат бывает:
  // "February 2025" (один месяц)
  // "February 2025 - March 2025" (два месяца в разные/одинаковые года)
  // Или даже "February - March 2025" (оба месяца в одном году)
  //
  // Разделим строку на части по разделителю ' - '
  const parts = headingValue.split(" - ");

  // Для каждой части отдельно подменим месяц
  const localizedParts = parts.map((part) => {
    // Пример part: "February 2025", "March 2025" или просто "February"
    const tokens = part.trim().split(" "); // ["February", "2025"] или ["February"]
    if (tokens.length === 2) {
      // month + year
      const [engMonth, year] = tokens;
      const ruMonth = MONTHS_RU[engMonth] ?? engMonth;
      return `${ruMonth} ${year}`;
    } else if (tokens.length === 1) {
      // только месяц (если библиотека выдает что-то вроде "February" без года)
      const engMonth = tokens[0];
      const ruMonth = MONTHS_RU[engMonth] ?? engMonth;
      return ruMonth;
    } else {
      // fallback, если формат вдруг иной
      return part;
    }
  });

  // Склеиваем части обратно, чтобы получить итоговый заголовок
  return localizedParts.join(" - " + " ");
}

const props = defineProps<
  RangeCalendarHeadingProps & { class?: HTMLAttributes["class"] }
>();
const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});
const forwardedProps = useForwardProps(delegatedProps);
</script>

<template>
  <RangeCalendarHeading
    v-slot="{ headingValue }"
    :class="cn('text-base text-[#2F3747] font-medium', props.class)"
    v-bind="forwardedProps"
  >
    {{ localizeHeading(headingValue) }}
  </RangeCalendarHeading>
</template>
