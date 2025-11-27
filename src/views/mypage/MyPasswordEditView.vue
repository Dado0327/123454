<template>
  <section class="container mx-auto mt-10 p-6 bg-white rounded-xl shadow space-y-6">

    <h1 class="text-2xl font-bold">비밀번호 변경</h1>

    <form class="space-y-5" @submit.prevent="submitForm">
      <!-- 현재 비밀번호 -->
      <div>
        <label class="font-semibold block mb-1">현재 비밀번호</label>
        <input
          v-model="form.currentPassword"
          type="password"
          class="w-full border rounded-lg px-3 py-2"
          placeholder="현재 비밀번호를 입력하세요"
        />
      </div>

      <!-- 새 비밀번호 -->
      <div>
        <label class="font-semibold block mb-1">새 비밀번호</label>
        <input
          v-model="form.newPassword"
          type="password"
          class="w-full border rounded-lg px-3 py-2"
          placeholder="새 비밀번호를 입력하세요"
        />
      </div>

      <!-- 새 비밀번호 확인 -->
      <div>
        <label class="font-semibold block mb-1">새 비밀번호 확인</label>
        <input
          v-model="form.newPasswordConfirm"
          type="password"
          class="w-full border rounded-lg px-3 py-2"
          placeholder="새 비밀번호를 다시 입력하세요"
        />
      </div>

      <!-- 에러 / 성공 메시지 -->
      <p v-if="errorMessage" class="text-red-500 text-sm">
        {{ errorMessage }}
      </p>
      <p v-if="successMessage" class="text-green-600 text-sm">
        {{ successMessage }}
      </p>

      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        :disabled="loading"
      >
        {{ loading ? '변경 중...' : '비밀번호 변경' }}
      </button>
    </form>

  </section>
</template>

<script setup>
import { ref } from 'vue'
import api from '../../services/api'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = ref({
  currentPassword: '',
  newPassword: '',
  newPasswordConfirm: ''
})

const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const submitForm = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  // 1) 새 비밀번호 & 확인 일치 확인
  if (form.value.newPassword !== form.value.newPasswordConfirm) {
    errorMessage.value = '새 비밀번호와 비밀번호 확인이 일치하지 않습니다.'
    return
  }

  // 2) 간단 유효성 검사 (원하면 더 강화 가능)
  if (!form.value.currentPassword || !form.value.newPassword) {
    errorMessage.value = '현재 비밀번호와 새 비밀번호를 모두 입력해주세요.'
    return
  }

  loading.value = true
  try {
    const res = await api.put('/me/password', {
      currentPassword: form.value.currentPassword,
      newPassword: form.value.newPassword
    })

    successMessage.value = res.data.message || '비밀번호가 변경되었습니다.'

    // 원하면 비밀번호 변경 후 마이페이지 메인으로 이동
    setTimeout(() => {
      router.push('/mypage')
    }, 1000)
  } catch (err) {
    console.error('비밀번호 변경 오류:', err)

    // 백엔드에서 내려주는 message 사용
    if (err.response?.data?.message) {
      errorMessage.value = err.response.data.message
    } else {
      errorMessage.value = '비밀번호 변경 중 오류가 발생했습니다.'
    }
  } finally {
    loading.value = false
  }
}
</script>
