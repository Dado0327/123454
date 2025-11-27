<template>
  <section class="container mx-auto mt-10 space-y-6">
    <h1 class="text-2xl font-bold">최근 본 숙소</h1>

    <!-- 로딩 -->
    <div v-if="loading" class="text-gray-500 text-center py-10">
      최근 본 숙소를 불러오는 중입니다...
    </div>

    <!-- 기록 없음 -->
    <div v-else-if="recentList.length === 0" class="text-gray-600 text-center py-10">
      최근 본 숙소가 없습니다.
    </div>

    <!-- 목록 -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="item in recentList"
        :key="item.accommodation_id"
        class="p-4 border rounded-xl bg-white shadow hover:shadow-lg transition cursor-pointer"
        @click="goDetail(item.accommodation_id)"
      >
        <!-- 메인 이미지 -->
        <img
          :src="getImage(item.main_image_url || item.image_url)"
          class="w-full h-40 object-cover rounded-lg mb-3"
          alt="숙소 이미지"
        />

        <!-- 숙소 이름 -->
        <h2 class="text-lg font-semibold">
          {{ item.name || item.accommodation_name }}
        </h2>

        <!-- 지역 -->
        <p class="text-gray-600">{{ item.region_city }}</p>

        <!-- 조회 날짜 -->
        <p class="text-sm mt-1 text-gray-500">
          마지막 조회:
          {{
            item.viewed_at
              ? formatDate(item.viewed_at)
              : item.updated_at
              ? formatDate(item.updated_at)
              : "날짜 없음"
          }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api'
import { useRouter } from 'vue-router'

const router = useRouter()

const loading = ref(true)
const recentList = ref([])

// ⭐ 기본 이미지 (백엔드에서 이미지 없을 때)
const fallbackImage =
  "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1?auto=format&fit=crop&w=800&q=60"

// ⭐ 이미지 처리
function getImage(url) {
  if (!url || url === "NULL" || url === "" || url === null) {
    return fallbackImage
  }
  // 서버에서 상대경로만 내려올 경우 자동 보정
  if (url.startsWith("uploads/")) {
    return `${import.meta.env.VITE_APP_API_BASE_URL}/${url}`
  }
  return url
}

// ⭐ 날짜 형식 변환
function formatDate(d) {
  if (!d) return "날짜 없음"
  const date = new Date(d)
  return isNaN(date.getTime()) ? "날짜 없음" : date.toLocaleString()
}

// ⭐ 상세 페이지 이동
function goDetail(id) {
  router.push(`/rooms/${id}`)
}

// ⭐ API 호출
onMounted(async () => {
  try {
    const res = await api.get('/users/recent')

    console.log("📌 최근 본 숙소 응답:", res.data)

    // res.data.data 형태일 가능성 대비
    recentList.value = res.data.data || res.data || []
  } catch (err) {
    console.error('최근 본 숙소 조회 오류:', err)
    alert('최근 본 숙소를 가져오지 못했습니다.')
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
</style>
