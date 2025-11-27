<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ type: '', tag: '' })   // ⭐ option, sort 제거 / tag 추가
  }
})

const emit = defineEmits(['update:modelValue'])

// props 기반 로컬 모델 생성
const model = reactive({ ...props.modelValue })

// model이 변경될 때 부모로 emit
watch(
  model,
  (val) => {
    emit('update:modelValue', { ...val })
  },
  { deep: true }
)

// 필터 리셋
function reset() {
  model.type = ''
  model.tag = ''
}

/* ============================
   🔥 실제 필터링에 필요한 옵션들
   백엔드와 동일하게 설정
============================ */
const types = ['전체', '한옥', '펜션', '게스트하우스']

// 예시 태그 (백엔드 Tag 테이블 기반)
const tags = ['주차 가능', '와이파이', '개별 바비큐']
</script>

<template>
  <div class="card p-4 grid grid-cols-2 md:grid-cols-4 gap-3">

    <!-- 숙소 유형 -->
    <select v-model="model.type" class="rounded-xl">
      <option value="">숙소 유형</option>
      <option v-for="t in types" :key="t" :value="t">
        {{ t }}
      </option>
    </select>

    <!-- 태그 -->
    <select v-model="model.tag" class="rounded-xl">
      <option value="">태그</option>
      <option v-for="t in tags" :key="t" :value="t">
        {{ t }}
      </option>
    </select>

    <!-- 리셋 버튼 -->
    <button class="btn-outline w-full" @click="reset">
      필터 초기화
    </button>
  </div>
</template>
