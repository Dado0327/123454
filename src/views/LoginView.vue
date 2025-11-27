<template>
  <section class="container max-w-md mx-auto mt-16 p-6 card space-y-6">
    <h1 class="text-2xl font-bold text-center">로그인</h1>

    <form @submit.prevent="submit" class="space-y-4">

      <!-- 이메일 -->
      <div>
        <label class="font-semibold">이메일</label>
        <input
          type="email"
          v-model="email"
          placeholder="이메일을 입력하세요"
          class="input"
          required
        />
      </div>

      <!-- 비밀번호 -->
      <div>
        <label class="font-semibold">비밀번호</label>
        <input
          type="password"
          v-model="password"
          placeholder="비밀번호를 입력하세요"
          class="input"
          required
        />
      </div>

      <button class="btn-primary w-full mt-4">로그인</button>
    </form>

    <!-- 🔵 비밀번호 찾기 -->
    <p class="text-center text-sm text-gray-600 mt-2">
      <router-link
        to="/forgot-password"
        class="text-blue-600 font-semibold hover:underline"
      >
        비밀번호를 잊으셨나요?
      </router-link>
    </p>

    <!-- 🔥 회원가입 링크 -->
    <p class="text-center text-sm text-gray-600 mt-3">
      계정이 없으신가요?
      <span
        class="text-blue-600 font-semibold cursor-pointer hover:underline"
        @click="goRegister"
      >
        회원가입
      </span>
    </p>

  </section>
</template>

<script setup>
import { ref } from 'vue'
import api from '../services/api'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'   // ⭐ Pinia 스토어 추가

const router = useRouter()
const auth = useAuthStore()    // ⭐ Pinia 스토어 사용

// form 데이터
const email = ref('')
const password = ref('')

// 로그인 요청
const submit = async () => {
  try {
    const res = await api.post('/auth/login', {
      email: email.value,
      password: password.value
    })

    console.log("🔥 LOGIN RESPONSE:", res.data)

    const {
      accessToken,
      refreshToken,
      userId,
      name,
      email: userEmail,
      nickname
    } = res.data

    // ⭐ user 객체로 통합 저장
    const userData = {
      userId,
      userEmail,
      name,
      nickname
    }

    localStorage.setItem("user", JSON.stringify(userData))
    localStorage.setItem("accessToken", accessToken)
    localStorage.setItem("refreshToken", refreshToken)

    // Pinia에도 저장
    auth.login({
      accessToken,
      refreshToken,
      userId,
      name,
      userEmail
    })

    alert('로그인 성공!')
    router.push('/')

  } catch (err) {
    console.error('로그인 오류:', err)
    alert(err.response?.data?.message || '로그인 실패!')
  }
}


// 🔥 회원가입 페이지로 이동
function goRegister() {
  router.push('/register')
}
</script>

<style scoped>
.card {
  @apply bg-white rounded-2xl shadow p-6;
}
.input {
  @apply w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200;
}
.btn-primary {
  @apply bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700;
}
</style>
