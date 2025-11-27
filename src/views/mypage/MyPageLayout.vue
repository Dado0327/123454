<template>
  <div class="container mt-10 flex gap-6">

    <!-- 📌 왼쪽 메뉴 -->
    <aside class="w-60 bg-white shadow rounded-xl p-4 space-y-3">

      <router-link
        to="/mypage"
        class="block px-3 py-2 rounded-md hover:bg-gray-100"
        :class="{ 'bg-brand-100 text-brand-700 font-semibold': isActive('/mypage') }"
      >
        내 정보
      </router-link>

      <router-link
        to="/mypage/reservations"
        class="block px-3 py-2 rounded-md hover:bg-gray-100"
        :class="{ 'bg-brand-100 text-brand-700 font-semibold': isActive('/mypage/reservations') }"
      >
        예약 확인
      </router-link>

      <router-link
        to="/mypage/history"
        class="block px-3 py-2 rounded-md hover:bg-gray-100"
        :class="{ 'bg-brand-100 text-brand-700 font-semibold': isActive('/mypage/history') }"
      >
        숙소 이용 내역
      </router-link>

      <router-link
        to="/mypage/favorites"
        class="block px-3 py-2 rounded-md hover:bg-gray-100"
        :class="{ 'bg-brand-100 text-brand-700 font-semibold': isActive('/mypage/favorites') }"
      >
        찜 목록
      </router-link>

      <!-- ⭐ 새로운 메뉴: 최근 본 숙소 -->
      <router-link
        to="/mypage/recent"
        class="block px-3 py-2 rounded-md hover:bg-gray-100"
        :class="{ 'bg-brand-100 text-brand-700 font-semibold': isActive('/mypage/recent') }"
      >
        최근 본 숙소
      </router-link>

    </aside>

    <!-- 📌 오른쪽 콘텐츠 -->
    <main class="flex-1">
      <router-view />
    </main>

  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()

function isActive(path) {
  return route.path === path
}
</script>
