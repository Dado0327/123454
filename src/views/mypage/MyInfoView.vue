<template>
  <section class="container mx-auto mt-10 p-6 bg-white rounded-xl shadow space-y-6">

    <h1 class="text-2xl font-bold">내 정보</h1>

    <!-- 로딩 -->
    <div v-if="loading" class="text-gray-500 text-center py-10">
      정보를 불러오는 중입니다...
    </div>

    <!-- 정보 표시 -->
    <div v-else-if="user" class="space-y-4">
      <div class="p-4 border rounded-xl bg-gray-50 space-y-2">

        <!-- 이름 -->
        <p class="text-lg font-semibold">이름: {{ user.name }}</p>

        <!-- ⭐ 닉네임 추가됨 -->
        <p class="text-gray-600">닉네임: {{ user.nickname || '미등록' }}</p>

        <!-- 이메일 -->
        <p class="text-gray-600">이메일: {{ user.email }}</p>

        <!-- 전화번호 -->
        <p class="text-gray-600">전화번호: {{ user.phone || '미등록' }}</p>

        <!-- 가입일 -->
        <p class="text-gray-600">가입일: {{ formatDate(user.created_at) }}</p>
      </div>

      <!-- 버튼 2개: 정보 수정 / 비밀번호 변경 -->
      <div class="flex gap-3 justify-end">

        <!-- 정보 수정 버튼 -->
        <RouterLink
          to="/mypage/info/edit"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          정보 수정하기
        </RouterLink>

        <!-- 비밀번호 변경 버튼 -->
        <RouterLink
          to="/mypage/password"
          class="px-4 py-2 bg-gray-700 text-white rounded-lg shadow hover:bg-gray-800 transition"
        >
          비밀번호 변경
        </RouterLink>

      </div>
    </div>

    <!-- 오류 -->
    <div v-else class="text-center text-red-500 py-10">
      회원 정보를 불러오지 못했습니다.
    </div>

  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api'
import { RouterLink } from 'vue-router'

const user = ref(null)
const loading = ref(true)

function formatDate(str) {
  if (!str) return '-'
  return new Date(str).toLocaleDateString()
}

onMounted(async () => {
  try {
    const res = await api.get('/me')

    // ⭐ nickname 포함된 user 전체 세팅
    user.value = res.data.user

  } catch (err) {
    console.error('회원 정보 오류:', err)
    user.value = null
  } finally {
    loading.value = false
  }
})
</script>
