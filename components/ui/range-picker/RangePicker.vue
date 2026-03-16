<script setup lang="ts">
import { ref, watch, computed } from "vue";
import { useMediaQuery } from "@vueuse/core";
import { CalendarDate } from "@internationalized/date";
import { DateFormatter, getLocalTimeZone } from "@internationalized/date";
import { Calendar as CalendarIcon } from "lucide-vue-next";

// -------------- ⬇️ добавляем новые помощники ⬇️ ------------------
/** Быстрая функция парсинга ДД.ММ.ГГГГ ➜ CalendarDate */
function parseRuDate(str: string): CalendarDate | null {
  const m = str.trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (!m) return null;
  const dd = Number(m[1]);
  const mm = Number(m[2]);
  const yyyy = Number(m[3]);

  if (!dd || !mm || !yyyy) return null;

  try {
    return new CalendarDate(yyyy, mm, dd);
  } catch {
    return null;
  }
}

/** Форматируем CalendarDate ➜ «01.05.2025» */
const formatRuDate = (d: CalendarDate | null) =>
  d
    ? `${String(d.day).padStart(2, "0")}.${String(d.month).padStart(2, "0")}.${
        d.year
      }`
    : "";
// ----------------------------------------------------------------

type NullableRange = { start: CalendarDate | null; end: CalendarDate | null };

const props = withDefaults(
  defineProps<{ modelValue?: NullableRange; label?: string }>(),
  { modelValue: () => ({ start: null, end: null }), label: "Выбрать даты" }
);
const emit = defineEmits<{
  "update:modelValue": [NullableRange];
  apply: [];
  clear: [];
}>();

const df = new DateFormatter("ru-RU", { dateStyle: "medium" });
const emptyRange: NullableRange = { start: null, end: null };
const tempValue = ref<NullableRange>({ ...props.modelValue });

// 🆕 строки ввода
const inputStart = ref(formatRuDate(props.modelValue.start));
const inputEnd = ref(formatRuDate(props.modelValue.end));

/* ─── 1. если пользователь печатает дату руками → обновляем tempValue ── */
watch([inputStart, inputEnd], ([s, e]) => {
  if (s.length === 10) {
    const startParsed = parseRuDate(s);
    if (startParsed) tempValue.value.start = startParsed;
  }

  if (e.length === 10) {
    const endParsed = parseRuDate(e);
    if (endParsed) tempValue.value.end = endParsed;
  }
});

/* ─── 2. если пользователь кликает в календаре → заполняем input‑ы ── */
watch(
  tempValue,
  (val) => {
    inputStart.value = formatRuDate(val.start);
    inputEnd.value = formatRuDate(val.end);
  },
  { deep: true }
);

/* существующая логика ____________________________________________ */
watch(
  () => props.modelValue,
  (val) => (tempValue.value = { ...val }),
  { immediate: true, deep: true }
);

const isOpen = ref(false);
const isMobile = useMediaQuery("(max-width: 1023px)");
const numberOfMonths = computed(() => (isMobile.value ? 1 : 2));

const applySelection = () => {
  if (tempValue.value.start && !tempValue.value.end) {
    tempValue.value.end = tempValue.value.start;
  }
  emit("update:modelValue", tempValue.value);
  emit("apply");
  isOpen.value = false;
};

const resetSelection = () => {
  tempValue.value = { ...emptyRange };
  inputStart.value = inputEnd.value = "";
  emit("update:modelValue", emptyRange);
  emit("clear");
  isOpen.value = false;
};

const formattedRange = computed(() => {
  const { start, end } = props.modelValue ?? emptyRange;
  if (!start) return "";
  const startStr = df.format(start.toDate(getLocalTimeZone()));
  return end
    ? `${startStr} – ${df.format(end.toDate(getLocalTimeZone()))}`
    : startStr;
});
</script>

<template>
  <ClientOnly>
    <div class="grid gap-2">
      <Popover v-model:open="isOpen">
        <PopoverTrigger as-child>
          <Button
            type="button"
            variant="field"
            size="sm"
            class="justify-start text-left"
          >
            <CalendarIcon class="mr-3 h-4 w-4" />
            <span v-if="formattedRange">{{ formattedRange }}</span>
            <span v-else>{{ props.label }}</span>
          </Button>
        </PopoverTrigger>

        <PopoverContent
          side="bottom"
          :align="isMobile ? 'center' : 'start'"
          :sideOffset="8"
          class="w-auto p-2 sm:p-4 relative sm:top-0 -top-[60px]"
        >
          <!-- сам календарь -->
          <RangeCalendar
            v-model="tempValue"
            weekday-format="short"
            :number-of-months="numberOfMonths"
            initial-focus
          />

          <div
            class="flex sm:flex-row flex-col sm:mt-3 sm:justify-between sm:items-center px-5"
          >
            <!-- 🆕 блок ручного ввода -->
            <div class="flex pb-0 sm:pb-5">
              <Input
                v-imask="{ mask: '00.00.0000' }"
                size="xs"
                v-model="inputStart"
                type="text"
                placeholder="От:"
                class="sm:max-w-[100px] max-w-[105px]"
              />
              <div
                class="w-[10px] self-center bg-[#2F3747] h-[1px] mx-2 inline-block"
              ></div>
              <Input
                v-imask="{ mask: '00.00.0000' }"
                size="xs"
                v-model="inputEnd"
                type="text"
                placeholder="До: "
                class="sm:max-w-[100px] max-w-[105px]"
              />
            </div>

            <div class="flex justify-end gap-2">
              <Button
                v-if="tempValue.start || tempValue.end"
                variant="ghostRounded"
                @click="resetSelection"
              >
                Сбросить
              </Button>
              <Button
                variant="default"
                @click="applySelection"
                :disabled="!tempValue.start || !tempValue.end"
              >
                Применить
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  </ClientOnly>
</template>
