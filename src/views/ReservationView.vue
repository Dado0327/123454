<template>
  <section class="container mx-auto mt-10 p-6 bg-white rounded-xl shadow space-y-6">

    <h1 class="text-2xl font-bold">예약하기</h1>

    <!-- 객실 정보 -->
    <div v-if="room" class="p-4 border rounded-lg bg-gray-50 space-y-2">
      <h2 class="text-xl font-semibold">{{ room.name }}</h2>
      <p class="text-gray-600">1박 기준 {{ room.base_price_per_night.toLocaleString() }}원</p>
    </div>

    <div v-else class="text-gray-500">객실 정보를 불러오는 중입니다...</div>

    <!-- 날짜 선택 -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="font-semibold">체크인 날짜</label>
        <input
          type="date"
          class="input"
          v-model="checkinDate"
          @change="calculateTotal"
        />
      </div>

      <div>
        <label class="font-semibold">체크아웃 날짜</label>
        <input
          type="date"
          class="input"
          v-model="checkoutDate"
          @change="calculateTotal"
        />
      </div>
    </div>

    <div class="p-4 rounded-lg border bg-gray-50 space-y-1">
      <p class="text-gray-700">숙박일수: <strong>{{ nights }}</strong> 박</p>
      <p class="text-gray-800 text-lg font-bold">
        총 금액: {{ totalPrice.toLocaleString() }} 원
      </p>
    </div>

    <button
      class="btn-primary w-full py-3 text-lg"
      :disabled="!canReserve"
      @click="submitReservation"
    >
      예약하기
    </button>

  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'
import { fetchAccommodationDetail } from '../services/accommodation'

const route = useRoute()
const router = useRouter()

const room = ref(null)
const checkinDate = ref('')
const checkoutDate = ref('')
const nights = ref(0)
const totalPrice = ref(0)

const canReserve = computed(() => {
  return checkinDate.value && checkoutDate.value && nights.value > 0
})

/* ================================
   숙소 + 객실 정보 불러오기
================================ */
onMounted(async () => {
  const accommodationId = Number(route.query.accommodationId)
  const roomTypeId = Number(route.query.roomTypeId)

  if (!accommodationId || !roomTypeId) {
    alert('잘못된 접근입니다.')
    return router.push('/')
  }

  try {
    const data = await fetchAccommodationDetail(accommodationId)

    room.value = data.rooms.find(
      r => Number(r.room_type_id) === roomTypeId
    )

    if (!room.value) {
      alert('객실 정보를 찾을 수 없습니다.')
      return router.push('/')
    }
  } catch (err) {
    console.error(err)
    alert('숙소 정보를 불러오는 중 오류가 발생했습니다.')
  }
})

/* ================================
   총 금액 계산
================================ */
function calculateTotal() {
  if (!checkinDate.value || !checkoutDate.value || !room.value) return

  const start = new Date(checkinDate.value)
  const end = new Date(checkoutDate.value)
  const diff = end - start

  if (diff <= 0) {
    nights.value = 0
    totalPrice.value = 0
    return
  }

  nights.value = diff / (1000 * 60 * 60 * 24)
  totalPrice.value = nights.value * Number(room.value.base_price_per_night)
}

/* ================================
   예약하기
================================ */
async function submitReservation() {
  if (!canReserve.value) {
    return alert('날짜를 올바르게 선택해주세요.')
  }

  const token = localStorage.getItem('accessToken')
  if (!token) {
    return router.push({ name: 'login', query: { redirect: route.fullPath } })
  }

  try {
    // ⭐ Authorization 직접 추가해서 확실하게 보냄
    await api.post(
      '/reservations',
      {
        room_type_id: room.value.room_type_id,
        checkin_date: checkinDate.value,
        checkout_date: checkoutDate.value,
        total_price: totalPrice.value
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    alert('예약이 완료되었습니다!')
    router.push('/mypage/reservations')

  } catch (err) {
    console.error('예약 오류:', err)

    if (err.response?.status === 401) {
      alert('로그인이 필요합니다.')
      return router.push('/login')
    }

    alert('예약 처리 중 오류가 발생했습니다.')
  }
}
</script>

<style scoped>
.input {
  @apply w-full border rounded-lg px-3 py-2 bg-white shadow-sm;
}
.btn-primary {
  @apply bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition;
}
</style>
