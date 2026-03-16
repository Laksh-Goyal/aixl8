<script setup lang="ts">
import {
  CalendarCell,
  CalendarCellTrigger,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHead,
  CalendarGridRow,
  CalendarHeadCell,
  CalendarHeader,
  CalendarHeading,
} from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  type DateValue,
  getLocalTimeZone,
  today,
  CalendarDate, // <== ДОБАВЬ если не было
} from "@internationalized/date";
import { useVModel } from "@vueuse/core";
import {
  CalendarRoot,
  type CalendarRootEmits,
  type CalendarRootProps,
  useDateFormatter,
  useForwardPropsEmits,
} from "reka-ui";
import { createDecade, createYear, toDate } from "reka-ui/date";
import { computed, type HTMLAttributes, type Ref } from "vue";

// Локаль для календаря
const locale = "ru";

const props = withDefaults(
  defineProps<CalendarRootProps & { class?: HTMLAttributes["class"] }>(),
  {
    modelValue: undefined,
    placeholder() {
      return today(getLocalTimeZone());
    },
    weekdayFormat: "short",
  }
);

// ✅ Расширяем CalendarRootEmits своим кастомным событием
const emits = defineEmits<{
  "update:modelValue": [DateValue];
  "update:placeholder": [DateValue];
  select: [CalendarDate];
}>();

const delegatedProps = computed(() => {
  const { class: _, placeholder: __, ...delegated } = props;
  return delegated;
});

const placeholder = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: today(getLocalTimeZone()),
}) as Ref<DateValue>;

const forwarded = useForwardPropsEmits(delegatedProps, emits);

const formatter = useDateFormatter(locale);

// ✅ Обработка выбора дня
function handleDaySelect(date: CalendarDate) {
  emits("select", date);
}
const currentYear = new Date().getFullYear();
const yearOptions = Array.from(
  { length: currentYear - 1900 + 1 },
  (_, i) => 1900 + i
);
</script>

<template>
  <CalendarRoot
    v-slot="{ date, grid, weekDays }"
    v-model:placeholder="placeholder"
    v-bind="forwarded"
    :locale="locale"
    class="'rounded-xl p-3"
  >
    <CalendarHeader>
      <CalendarHeading class="flex w-full items-center justify-between gap-2">
        <!-- Селект для месяцев -->
        <Select
          :default-value="placeholder.month.toString()"
          @update:model-value="
            (v) => {
              if (!v || !placeholder) return;
              if (Number(v) === placeholder?.month) return;
              placeholder = placeholder.set({
                month: Number(v),
              });
            }
          "
        >
          <SelectTrigger
            aria-label="Выберите месяц"
            class="w-[60%] capitalize border"
          >
            <SelectValue placeholder="Месяц" />
          </SelectTrigger>
          <SelectContent class="max-h-[200px]">
            <SelectItem
              class="capitalize"
              v-for="month in createYear({ dateObj: date })"
              :key="month.toString()"
              :value="month.month.toString()"
            >
              {{ formatter.custom(toDate(month), { month: "long" }) }}
            </SelectItem>
          </SelectContent>
        </Select>

        <!-- Селект для года -->
        <Select
          :default-value="placeholder.year.toString()"
          @update:model-value="
            (v) => {
              if (!v || !placeholder) return;
              if (Number(v) === placeholder?.year) return;
              placeholder = placeholder.set({
                year: Number(v),
              });
            }
          "
        >
          <SelectTrigger aria-label="Выберите год" class="w-[40%]">
            <SelectValue placeholder="Год" />
          </SelectTrigger>
          <SelectContent class="max-h-[200px]">
            <SelectItem
              v-for="year in yearOptions"
              :key="year"
              :value="year.toString()"
            >
              {{ year }}
            </SelectItem>
          </SelectContent>
        </Select>
      </CalendarHeading>
    </CalendarHeader>

    <div class="flex flex-col space-y-4 pt-4 sm:flex-row sm:gap-x-4 sm:gap-y-0">
      <CalendarGrid v-for="month in grid" :key="month.value.toString()">
        <CalendarGridHead>
          <CalendarGridRow>
            <CalendarHeadCell
              class="capitalize"
              v-for="day in weekDays"
              :key="day"
            >
              {{ day }}
            </CalendarHeadCell>
          </CalendarGridRow>
        </CalendarGridHead>
        <CalendarGridBody class="grid">
          <CalendarGridRow
            v-for="(weekDates, index) in month.rows"
            :key="`weekDate-${index}`"
            class="mt-2 w-full"
          >
            <CalendarCell
              v-for="weekDate in weekDates"
              :key="weekDate.toString()"
              :date="weekDate"
            >
              <CalendarCellTrigger
                :day="weekDate"
                :month="month.value"
                @click="handleDaySelect(weekDate)"
              />
            </CalendarCell>
          </CalendarGridRow>
        </CalendarGridBody>
      </CalendarGrid>
    </div>
  </CalendarRoot>
</template>
