<script setup lang="ts">
import { cn } from '@/lib/utils'
import { PinInputInput, type PinInputInputProps, useForwardProps } from 'radix-vue'
import { computed, type HTMLAttributes } from 'vue'

const props = defineProps<PinInputInputProps & { class?: HTMLAttributes['class'] }>()

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props
  return delegated
})

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <PinInputInput v-bind="forwardedProps" :class="cn('relative h-[50px] sm:h-[57px] text-center bg-[#F3F6FA] focus:outline-none focus:ring-[#99b1e6] focus-visible:bg-[#EEF0F7] focus:ring-2 mr-[0.4rem] sm:mr-[0.6rem] last:mr-0 flex-1 focus:relative focus:z-10 flex  w-10 items-center justify-center border-none text-sm transition-all rounded-[10px]', props.class)" />
</template>
