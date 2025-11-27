<template>
  <div :class="mine ? 'text-right' : 'text-left'">
    <div
      class="inline-block px-4 py-2 rounded-2xl max-w-[70%] break-words"
      :class="mine ? 'bg-brand-600 text-white ml-auto' : 'bg-white border'"
    >
      {{ message.content }}
    </div>
    <div class="text-xs text-gray-400 mt-1" :class="mine ? 'text-right' : 'text-left'">
      {{ time }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  mine: Boolean,
  message: Object
})

const time = computed(() => {
  if (!props.message.createdAt) return ""
  return new Date(props.message.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  })
})
</script>
