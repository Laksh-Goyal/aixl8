<script setup lang="ts">
import { type HTMLAttributes, computed } from 'vue'
import { TabsList, type TabsListProps } from 'radix-vue'
import { cn } from '@/lib/utils'

const props = defineProps<TabsListProps & { class?: HTMLAttributes['class'] }>()

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props

  return delegated
})
</script>

<template>
  <TabsList
    v-bind="delegatedProps"
    :class="cn(
      'inline-flex sm:h-10  items-center py-3 sm:py-9 px-4 sm:px-4 sm:justify-center rounded-[80px] bg-transparent border border-[#fff2]  gray-light',
      props.class,
    )"
  >
    <slot />
  </TabsList>
</template>
