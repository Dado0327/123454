<template>
  <section class="container mx-auto mt-10 space-y-6">
    <h1 class="text-2xl font-bold">예약 확인</h1>

    <!-- 로딩 -->
    <div v-if="loading" class="text-gray-500 text-center py-10">
      예약 정보를 불러오는 중입니다...
    </div>

    <!-- 예약 없음 -->
    <div v-else-if="reservations.length === 0" class="text-gray-600 text-center py-10">
      예약 내역이 없습니다.
    </div>

    <!-- 예약 목록 -->
    <div v-else class="space-y-4">
      <div
        v-for="res in reservations"
        :key="res.reservation_id"
        class="p-4 border rounded-xl bg-white shadow transition hover:shadow-md"
      >
        <h2 class="text-lg font-semibold">
          {{ res.accommodation_name }} — {{ res.room_name }}
        </h2>

        <p class="text-sm text-gray-600">
          체크인: {{ formatDate(res.checkin_date) }} /
          체크아웃: {{ formatDate(res.checkout_date) }}
        </p>

        <p class="text-sm text-gray-600">
          숙박일수: {{ calcNights(res.checkin_date, res.checkout_date) }}박
        </p>

        <p class="text-lg font-bold mt-1">
          총 금액: {{ res.total_price.toLocaleString() }} 원
        </p>

        <!-- 상태 표시 -->
        <div class="flex items-center gap-2 mt-3">
          <span>상태:</span>

          <span
            class="flex items-center gap-1 font-semibold"
            :class="{
              'text-green-600': res.status === 'CONFIRMED',
              'text-red-600': res.status === 'CANCELLED',
              'text-gray-700': res.status === 'PENDING',
              'text-blue-600': res.status === 'COMPLETED'
            }"
          >
            <span v-html="statusIcon(res.status)" class="text-lg"></span>
            {{ translateStatus(res.status) }}
          </span>
        </div>

        <!-- 버튼 -->
        <div class="flex gap-3 mt-4">
          <button
            v-if="res.status !== 'CANCELLED' && res.status !== 'COMPLETED'"
            class="btn-outline px-4 py-2 text-red-600 border-red-400 hover:bg-red-50"
            @click="cancelReservation(res.reservation_id)"
          >
            예약 취소
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api'

const reservations = ref([])
const loading = ref(true)

/* 날짜 변환 */
function formatDate(str) {
  return new Date(str).toLocaleDateString()
}

/* 상태 한글 변환 */
function translateStatus(status) {
  if (status === 'CONFIRMED') return '확정'
  if (status === 'CANCELLED') return '취소됨'
  if (status === 'PENDING') return '대기'
  if (status === 'COMPLETED') return '사용 완료'
  return status
}

/* 상태 아이콘 */
function statusIcon(status) {
  if (status === 'CONFIRMED') return '✅'
  if (status === 'CANCELLED') return '❌'
  if (status === 'PENDING') return '⏳'
  if (status === 'COMPLETED') return '✔️'
  return 'ℹ️'
}

/* 박수 계산 */
function calcNights(start, end) {
  const s = new Date(start)
  const e = new Date(end)
  return (e - s) / (1000 * 60 * 60 * 24)
}

/* ================================
   예약 목록 불러오기
================================ */
async function loadReservations() {
  try {
    // ⭐ 수정됨: accessToken 사용
    const token = localStorage.getItem('accessToken')
    if (!token) {
      return alert('로그인이 필요합니다.')
    }

    const res = await api.get('/me/reservations')

    reservations.value = res.data || []
  } catch (err) {
    console.error('예약 목록 불러오기 실패:', err)
  } finally {
    loading.value = false
  }
}

onMounted(loadReservations)

/* ================================
   예약 취소
================================ */
async function cancelReservation(id) {
  if (!confirm('정말로 예약을 취소하시겠습니까?')) return

  try {
    await api.delete(`/reservations/${id}`)

    alert('예약이 취소되었습니다.')
    loadReservations()
  } catch (err) {
    alert('예약 취소 중 오류 발생')
    console.error(err)
  }
}
</script>

<style scoped>
.btn-outline {
  @apply border rounded-lg font-semibold transition;
}
</style>
