<template>
  <section class="container max-w-md mx-auto mt-16 p-6 card space-y-6">

    <h1 class="text-2xl font-bold text-center">회원가입</h1>

    <!-- 입력폼 -->
    <div class="space-y-4">

      <!-- 이메일 -->
      <div>
        <label class="font-semibold">이메일</label>
        <div class="flex gap-2">
          <input
            type="email"
            v-model="email"
            placeholder="example@email.com"
            class="input flex-1"
          />

          <button
            class="btn-secondary"
            @click="sendCode"
            :disabled="isSending"
          >
            {{ isSending ? '전송 중...' : '인증요청' }}
          </button>
        </div>

        <!-- 인증번호 입력창 -->
        <div v-if="isCodeSent" class="mt-3 space-y-2">

          <div class="flex gap-2">
            <input
              type="text"
              v-model="code"
              placeholder="인증번호 입력"
              class="input flex-1"
            />

            <button class="btn-outline" @click="verifyCode" :disabled="verified">
              인증확인
            </button>
          </div>

          <p class="text-sm text-gray-600" v-if="timer > 0">
            남은 시간: <strong>{{ formatTime }}</strong>
          </p>

          <button
            class="text-blue-600 text-sm underline"
            @click="sendCode"
            v-if="timer === 0 && !verified"
          >
            인증번호 재전송
          </button>

          <p v-if="verified" class="text-green-600 text-sm">
            ✔ 이메일 인증이 완료되었습니다!
          </p>

        </div>
      </div>

      <!-- 비밀번호 -->
      <div>
        <label class="font-semibold">비밀번호</label>
        <input
          type="password"
          v-model="password"
          class="input"
          placeholder="비밀번호 입력"
        />
      </div>

      <!-- 이름 -->
      <div>
        <label class="font-semibold">이름</label>
        <input
          type="text"
          v-model="name"
          class="input"
          placeholder="이름을 입력하세요"
        />
      </div>

      <!-- ⭐ 닉네임 추가 -->
      <div>
        <label class="font-semibold">닉네임 (선택)</label>
        <input
          type="text"
          v-model="nickname"
          class="input"
          placeholder="닉네임을 입력하세요"
        />
      </div>

      <!-- 전화번호 -->
      <div>
        <label class="font-semibold">전화번호 (선택)</label>
        <input
          type="text"
          v-model="phone"
          class="input"
          placeholder="010-0000-0000"
        />
      </div>

      <!-- 회원가입 버튼 -->
      <button
        class="btn-primary w-full mt-4"
        :disabled="!verified || isSubmitting"
        @click="submit"
      >
        {{ isSubmitting ? '처리 중...' : '회원가입' }}
      </button>

    </div>

  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import api from '../services/api'
import { useRouter } from 'vue-router'

const router = useRouter()

// 입력 데이터
const email = ref('')
const password = ref('')
const name = ref('')
const nickname = ref('')  // ⭐ 닉네임 추가됨
const phone = ref('')

const code = ref('')

// 인증 상태
const isSending = ref(false)
const isCodeSent = ref(false)
const verified = ref(false)

// 타이머
const timer = ref(0)
let interval = null

/* -----------------------------
 ⏳ 타이머 표시
------------------------------ */
const formatTime = computed(() => {
  const m = Math.floor(timer.value / 60)
  const s = timer.value % 60
  return `${m}:${s.toString().padStart(2, '0')}`
})

/* -----------------------------
 📧 인증번호 발송
------------------------------ */
const sendCode = async () => {
  if (!email.value) return alert('이메일을 입력해주세요.')

  try {
    isSending.value = true

    await api.post('/auth/email/send', { email: email.value })

    alert('인증번호가 이메일로 발송되었습니다.')
    isCodeSent.value = true
    verified.value = false

    timer.value = 300
    clearInterval(interval)
    interval = setInterval(() => {
      timer.value--
      if (timer.value <= 0) clearInterval(interval)
    }, 1000)

  } catch (err) {
    alert(err.response?.data?.message || '인증번호 발송 실패')
  } finally {
    isSending.value = false
  }
}

/* -----------------------------
 ✔ 인증번호 확인
------------------------------ */
const verifyCode = async () => {
  if (!code.value) return alert('인증번호를 입력해주세요.')

  try {
    await api.post('/auth/email/verify', {
      email: email.value,
      code: code.value
    })

    alert('이메일 인증이 완료되었습니다!')
    verified.value = true
    clearInterval(interval)

  } catch (err) {
    alert(err.response?.data?.message || '인증 실패')
  }
}

/* -----------------------------
 🟦 회원가입 요청
------------------------------ */
const isSubmitting = ref(false)

const submit = async () => {
  if (!verified.value)
    return alert('이메일 인증이 필요합니다.')

  try {
    isSubmitting.value = true

    await api.post('/register', {
      email: email.value,
      password: password.value,
      name: name.value,
      nickname: nickname.value || null,  // ⭐ 닉네임 추가
      phone: phone.value || null
    })

    alert('회원가입이 완료되었습니다!')
    router.push('/login')

  } catch (err) {
    alert(err.response?.data?.message || '회원가입 실패')
  } finally {
    isSubmitting.value = false
  }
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
  @apply bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 disabled:bg-gray-400;
}
.btn-secondary {
  @apply bg-gray-800 text-white px-4 py-2 rounded-xl text-sm hover:bg-gray-900 disabled:bg-gray-500;
}
.btn-outline {
  @apply border border-gray-400 px-4 py-2 rounded-xl;
}
</style>
