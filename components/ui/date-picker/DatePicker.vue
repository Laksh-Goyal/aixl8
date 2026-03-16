<script setup lang="ts">
import { ref, computed } from "vue";
import { useField } from "vee-validate";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-vue-next";
import {
  CalendarDate,
  parseDate,
  today,
  getLocalTimeZone,
} from "@internationalized/date";

const props = defineProps<{
  value: string | null;
  setValue: (val: string) => void;
}>();

const isOpen = ref(false);

const calendarValue = computed<CalendarDate | undefined>({
  get: () => (props.value ? parseDate(props.value) : undefined),
  set: (d) => {
    if (d) {
      const iso = `${d.year}-${String(d.month).padStart(2, "0")}-${String(
        d.day
      ).padStart(2, "0")}`;
      props.setValue(iso);
    }
  },
});

function onSelectDate(d: CalendarDate) {
  calendarValue.value = d;
  isOpen.value = false;

  nextTick(() => {
    const input = document.querySelector(
      'input[name="recipientBirthDate"]'
    ) as HTMLInputElement;
    if (input) {
      input.focus();
      input.blur();
    }
  });
}
</script>

<template>
  <Popover v-model:open="isOpen">
    <PopoverTrigger as-child>
      <div class="relative">
        <div class="border ml-2 py-[1.4rem] px-5 rounded-2xl">
          <CalendarIcon class="h-4 w-4 text-[#69727D] cursor-pointer" />
        </div>
      </div>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0">
      <Calendar
        v-model="calendarValue"
        calendar-label="Дата"
        :min-value="new CalendarDate(1900, 1, 1)"
        :max-value="today(getLocalTimeZone())"
        @select="onSelectDate"
      />
    </PopoverContent>
  </Popover>
</template>
