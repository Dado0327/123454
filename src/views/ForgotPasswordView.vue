<template>
  <section class="container mx-auto mt-20 max-w-md bg-white p-8 rounded-xl shadow space-y-6">
    
    <h1 class="text-2xl font-bold text-center">비밀번호 찾기</h1>

    <p class="text-gray-600 text-center">
      가입하신 이메일로 임시 비밀번호가 발송됩니다.
    </p>

    <form @submit.prevent="submitForm" class="space-y-4">

      <!-- 이메일 입력 -->
      <div>
        <label class="font-semibold">이메일</label>
        <input
          type="email"
          v-model="email"
          class="w-full border rounded-lg px-3 py-2 mt-1"
          placeholder="example@email.com"
          required
        />
      </div>

      <!-- 메시지 -->
      <p v-if="message" class="text-center text-green-600 font-bold">{{ message }}</p>
      <p v-if="errorMessage" class="text-center text-red-500 font-bold">{{ errorMessage }}</p>

      <!-- 전송 버튼 -->
      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        임시 비밀번호 발송
      </button>

      <!-- 로그인으로 돌아가기 -->
      <div class="text-center mt-4">
        <RouterLink to="/login" class="text-blue-600 hover:underline">
          로그인 화면으로 돌아가기
        </RouterLink>
      </div>

    </form>

  </section>
</template>

<script setup>
import { ref } from 'vue'
import api from '../services/api'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const message = ref('')
const errorMessage = ref('')

const submitForm = async () => {
  message.value = ''
  errorMessage.value = ''

  try {
    const res = await api.post('/auth/password/reset', { email: email.value })

    message.value = res.data.message || '임시 비밀번호가 발송되었습니다.'

    // 2~3초 후 로그인으로 이동
    setTimeout(() => {
      router.push('/login')
    }, 2000)

  } catch (err) {
    if (err.response?.data?.message) {
      errorMessage.value = err.response.data.message
    } else {
      errorMessage.value = '오류가 발생했습니다.'
    }
  }
}
</script>
