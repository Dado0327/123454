<script setup>
import { ref, watch, onMounted } from 'vue'
import api from '../services/api.js'
import RoomCard from '../components/room/RoomCard.vue'
import TagModal from '../components/TagModal.vue'

/* =============================
   상태 변수
============================= */
const filter = ref({ type: '', tag: '' })
const rooms = ref([])
const searchKeyword = ref('')
const searchQuery = ref('')
const showTagModal = ref(false)
const selectedTags = ref([])

/* =============================
   숙소 목록 불러오기
============================= */
async function fetchRooms() {
  try {
    const params = {
      type: filter.value.type || '',
      tags: selectedTags.value.join(','),
      keyword: searchQuery.value || '',
      page: 1,
      limit: 15
    }

    const { data } = await api.get('/accommodations', { params })
    rooms.value = data.data || []
  } catch (err) {
    console.error('숙소 목록 조회 실패:', err)
    rooms.value = []
  }
}

/* =============================
   검색 실행
============================= */
function runSearch() {
  searchQuery.value = searchKeyword.value.trim()
  fetchRooms()
}

/* =============================
   필터 + 검색 초기화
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

function applyTags(tags) {
  selectedTags.value = tags
  showTagModal.value = false
  fetchRooms()
}

watch(rooms, () => {
  console.log("📌 RoomsView rooms (정확한 필드 확인):")
  rooms.value.forEach((r, i) => {
    console.log(`${i}번 → main_image_url:`, r.main_image_url, " / type:", r.type, " / name:", r.name)
  })
})

</script>

<template>
<section class="container mt-6 space-y-6">

  <!-- 검색바 -->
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

  <!-- 드롭다운 + 버튼 -->
  <div class="grid grid-cols-3 gap-4 mb-2 mt-1">

    <!-- 숙소 유형 -->
    <div class="relative">
      <select
        v-model="filter.type"
        class="appearance-none w-full px-4 py-2 rounded-xl border border-gray-300 bg-white shadow-sm cursor-pointer text-gray-700 focus:ring-2 focus:ring-orange-300"
      >
        <option value="">숙소 유형</option>
        <option value="호텔">호텔</option>
        <option value="한옥">한옥</option>
        <option value="풀빌라">풀빌라</option>
        <option value="글램핑">글램핑</option>
        <option value="펜션">펜션</option>
      </select>

      <span class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">▼</span>
    </div>

   <!-- 태그 선택 -->
<div class="relative">

  <!-- 모달 열기 버튼 -->
  <button
    class="w-full px-4 py-2 rounded-xl border border-gray-300 bg-white shadow-sm hover:bg-gray-50 cursor-pointer"
    @click="showTagModal = true"
  >
    태그 선택
  </button>

  <!-- 선택된 태그 뱃지 -->
  <div v-if="selectedTags.length > 0" class="flex gap-2 mt-2 flex-wrap">
    <span
      v-for="tag in selectedTags"
      :key="tag"
      class="px-3 py-1 bg-orange-100 text-orange-600 rounded-xl text-sm"
    >
      {{ tag }}
    </span>
  </div>
</div>

<!-- 태그 선택 모달 컴포넌트 -->
<TagModal
  v-if="showTagModal"
  :defaultSelected="selectedTags"
  @apply="applyTags"
  @close="showTagModal = false"
/>


    <!-- 필터 초기화 -->
    <button 
      class="w-full px-4 py-2 rounded-xl font-semibold border border-gray-300 bg-white hover:bg-gray-50 hover:shadow-sm transition"
      @click="resetFilter"
    >
      필터 초기화
    </button>
  </div>

  <!-- 숙소 카드 목록 -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <RoomCard 
      v-for="r in rooms"
      :key="r.accommodation_id"
      :room="r"
    />
  </div>

</section>
</template>
