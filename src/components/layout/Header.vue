<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <header class="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
    <div class="container h-16 flex items-center justify-between">

      <!-- Logo -->
      <router-link
        to="/"
        class="text-xl font-bold transition-all duration-300"
        @mouseenter="hoverLogo = true"
        @mouseleave="hoverLogo = false"
        :class="hoverLogo 
          ? 'text-brand-600 scale-110 glowing' 
          : 'text-brand-700'"
      >
        HowGyeungju?
      </router-link>

      <!-- Navigation -->
      <nav class="flex items-center gap-3">

        <router-link to="/rooms" class="btn-outline">
          숙소찾기
        </router-link>

        <!-- 로그인 시에만 -->
        <router-link
          v-if="auth.isLoggedIn"
          to="/chat"
          class="btn-outline"
        >
          채팅
        </router-link>

        <router-link
          v-if="auth.isLoggedIn"
          to="/mypage"
          class="btn-outline"
        >
          마이페이지
        </router-link>

        <!-- 로그인 안 되어있으면 로그인 버튼 -->
        <router-link
          v-if="!auth.isLoggedIn"
          to="/login"
          class="btn-primary"
        >
          로그인
        </router-link>

        <!-- 로그인 되어있으면 로그아웃 버튼 -->
        <button
          v-if="auth.isLoggedIn"
          @click="handleLogout"
          class="btn-primary"
        >
          로그아웃
        </button>

      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'   // ⭐ Pinia 스토어 가져오기

const router = useRouter()
const auth = useAuthStore()       // ⭐ Pinia state 사용

const hoverLogo = ref(false)

const handleLogout = () => {
  auth.logout()                  // ⭐ Pinia에서 로그아웃
  router.push('/')               // 메인으로 이동
}
</script>

<style scoped>
.glowing {
  text-shadow:
    0 0 10px rgba(255, 255, 255, 0.4),
    0 0 18px rgba(255, 200, 120, 0.6),
    0 0 25px rgba(255, 170, 80, 0.8);
}

a {
  transition: all 0.25s ease-in-out;
}
</style>
