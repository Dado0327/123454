<template>
  <div class="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
    <div class="bg-white w-[350px] p-5 rounded-2xl shadow-xl space-y-4">

      <h2 class="text-xl font-bold text-center">태그 선택</h2>

      <div class="grid grid-cols-2 gap-3">
        <button
          v-for="tag in tags"
          :key="tag"
          @click="toggle(tag)"
          :class="[
            'px-3 py-2 rounded-xl border',
            selected.includes(tag)
              ? 'bg-orange-500 text-white border-orange-500'
              : 'bg-white text-gray-600'
          ]"
        >
          {{ tag }}
        </button>
      </div>

      <div class="flex gap-3 pt-3">
        <button class="flex-1 bg-gray-200 py-2 rounded-xl" @click="$emit('close')">
          취소
        </button>

        <button class="flex-1 bg-orange-500 text-white py-2 rounded-xl" @click="apply">
          적용
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref , watch } from 'vue'

const props = defineProps({
  defaultSelected: Array
})

const emit = defineEmits(['apply', 'close'])

const tags = [
  "스파",
  "바베큐가능",
  "오션뷰",
  "수영장",
  "와이파이",
  "조식제공",
  "키즈룸",
  "캠프파이어 가능",
  "주차가능",
  "픽업가능",
  "테라스",
  "반려견동반",
  "취사가능",
  "룸서비스",
  "넷플릭스",
  "노래방",
  "컴퓨터",
  "파티룸",
  "OTT",
  "버스터미널 가까움",
  "미니바",
  "금연객실",
  "피트니스",
  "사우나",
  "루프탑",
  "엘리베이터"
]

const selected = ref([...props.defaultSelected])

watch(
    () => props.defaultSelected,
    (newVal) => {
        selected.value = [...newVal]
    }
)

function toggle(tag) {
  if (selected.value.includes(tag)) {
    selected.value = selected.value.filter(t => t !== tag)
  } else {
    selected.value.push(tag)
  }
}

function apply() {
  emit("apply", selected.value)
}
</script>
