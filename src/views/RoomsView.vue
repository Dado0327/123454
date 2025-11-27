<script setup>
import { ref, watch, onMounted } from 'vue'
import api from '../services/api.js'
import RoomCard from '../components/room/RoomCard.vue'

/* =============================
   🔧 상태 변수
============================= */
const filter = ref({ type: '', tag: '' })
const rooms = ref([])
const searchKeyword = ref('')
const searchQuery = ref('')

/* =============================
   📌 숙소 목록 불러오기
============================= */
async function fetchRooms() {
  try {
    const params = {
      type: filter.value.type || '',
      tag: filter.value.tag || '',
      keyword: searchQuery.value || '',
      page: 1,
      limit: 20
    }

    const { data } = await api.get('/accommodations', { params })
    rooms.value = data.data || []
  } catch (err) {
    console.error('숙소 목록 조회 실패:', err)
    rooms.value = []
  }
}

/* =============================
   🔍 검색 실행
============================= */
function runSearch() {
  searchQuery.value = searchKeyword.value.trim()
  fetchRooms()
}

/* =============================
   🔄 필터 + 검색 초기화
============================= */
function resetFilter() {
  filter.value = { type: '', tag: '' }
  searchKeyword.value = ''
  searchQuery.value = ''
  fetchRooms()
}

/* =============================
   필터 변경 시 자동 재조회
============================= */
watch(filter, fetchRooms, { deep: true })

/* =============================
   첫 로딩 시 전체 숙소 가져오기
============================= */
onMounted(fetchRooms)
</script>

<template>
<section class="container mt-6 space-y-6">

  <!-- 🔍 검색바 -->
  <div class="flex justify-center w-full">
    <div class="flex w-full max-w-xl gap-2">
      <input
        v-model="searchKeyword"
        type="text"
        placeholder="숙소 이름을 검색하세요..."
        class="flex-1 px-4 py-2 border rounded-xl shadow-sm"
        @keyup.enter="runSearch"
      />

      <button
        class="bg-orange-500 text-white px-5 py-2 rounded-xl font-semibold hover:bg-orange-600 transition"
        @click="runSearch"
      >
        검색
      </button>
    </div>
  </div>

  <!-- 📌 C 스타일: 균등 3열 드롭다운 + 버튼 -->
  <div class="grid grid-cols-3 gap-4 mb-2 mt-1">

    <!-- 숙소 유형 -->
    <div class="relative">
      <select
        v-model="filter.type"
        class="appearance-none w-full px-4 py-2 rounded-xl border border-gray-300 bg-white shadow-sm cursor-pointer text-gray-700 focus:ring-2 focus:ring-orange-300"
      >
        <option value="">숙소 유형</option>
        <option value="호텔">호텔</option>
        <option value="리조트/콘도">리조트·콘도</option>
        <option value="펜션/풀빌라">펜션·풀빌라</option>
        <option value="게스트하우스">게스트하우스</option>
      </select>

      <span class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">▼</span>
    </div>

    <!-- 태그 -->
    <div class="relative">
      <select
        v-model="filter.tag"
        class="appearance-none w-full px-4 py-2 rounded-xl border border-gray-300 bg-white shadow-sm cursor-pointer text-gray-700 focus:ring-2 focus:ring-orange-300"
      >
        <option value="">태그</option>
        <option value="스파">스파</option>
        <option value="조식 포함">조식 포함</option>
        <option value="주차 가능">주차 가능</option>
        <option value="반려동물">반려동물</option>
      </select>

      <span class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">▼</span>
    </div>

    <!-- 필터 초기화 -->
    <button 
      class="w-full px-4 py-2 rounded-xl font-semibold border border-gray-300 bg-white hover:bg-gray-50 hover:shadow-sm transition"
      @click="resetFilter"
    >
      필터 초기화
    </button>
  </div>

  <!-- 📌 숙소 카드 목록 -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <RoomCard 
      v-for="r in rooms"
      :key="r.accommodation_id"
      :room="r"
    />
  </div>

</section>
</template>
