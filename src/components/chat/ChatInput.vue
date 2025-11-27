<template>
  <div class="mt-4 flex items-center gap-2">
    <input
      v-model="text"
      @keyup.enter="submit"
      class="flex-1 border rounded-xl px-4 py-2 bg-white shadow-sm"
      placeholder="메시지를 입력하세요..."
    />
    <button @click="submit" class="btn-primary px-4 py-2">전송</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['send'])
const text = ref('')

function submit() {
  if (!text.value.trim()) return
  emit('send', text.value)
  text.value = ''
}
</script>
