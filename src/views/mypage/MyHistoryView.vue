<template>
  <section class="container mx-auto mt-10 space-y-6">
    <h1 class="text-2xl font-bold">숙소 이용 내역</h1>

    <!-- 로딩 -->
    <div v-if="loading" class="text-gray-500 text-center py-10">
      숙소 이용 내역을 불러오는 중입니다...
    </div>

    <!-- 이용 내역 없음 -->
    <div v-else-if="historyList.length === 0" class="text-gray-600 text-center py-10">
      아직 이용 완료된 숙소가 없습니다.
    </div>

    <!-- 이용 내역 리스트 -->
    <div v-else class="space-y-4">
      <div
        v-for="res in historyList"
        :key="res.reservation_id"
        class="p-4 border rounded-xl bg-white shadow hover:shadow-md transition"
      >
        <h2 class="text-lg font-semibold">
          {{ res.accommodation_name }} — {{ res.room_name }}
        </h2>

        <p class="text-sm text-gray-600">
          체크인: {{ formatDate(res.checkin_date) }} /
          체크아웃: {{ formatDate(res.checkout_date) }}
        </p>

        <p class="text-sm mt-1 text-gray-700">
          이용 완료일: <strong>{{ formatDate(res.checkout_date) }}</strong>
        </p>

        <p class="text-lg font-bold mt-1">
          총 금액: {{ res.total_price?.toLocaleString() }} 원
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api'

const loading = ref(true)
const historyList = ref([])

/* 날짜 변환 */
function formatDate(str) {
  if (!str) return '-'
  return new Date(str).toLocaleDateString()
}

onMounted(async () => {
  try {
    const token = localStorage.getItem("accessToken")

    // 🔥 올바른 API + 올바른 Authorization
    const res = await api.get('/me/reservations', {
      headers: { Authorization: `Bearer ${token}` }
    })

    console.log("🔍 서버에서 받은 예약 데이터:", res.data)

    const allReservations = Array.isArray(res.data) ? res.data : []

    const today = new Date()

    // ⭐ checkout_date 가 오늘보다 "이미 지난" 예약만 가져오기
    historyList.value = allReservations.filter(res => {
      if (!res.checkout_date) return false
      return new Date(res.checkout_date) < today
    })

    console.log("📌 필터링된 이용내역:", historyList.value)

  } catch (err) {
    console.error("🚨 숙소 이용 내역 불러오기 오류:", err)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
</style>
