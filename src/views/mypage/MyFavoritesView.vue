<template>
  <section class="container mx-auto mt-10 space-y-6">
    <h1 class="text-2xl font-bold">찜 목록</h1>

    <!-- 로딩 -->
    <div v-if="loading" class="text-gray-500 text-center py-10">
      찜 목록을 불러오는 중입니다...
    </div>

    <!-- 데이터 없음 -->
    <div v-else-if="favorites.length === 0" class="text-gray-600 text-center py-10">
      찜한 숙소가 없습니다.
    </div>

    <!-- 찜 목록 -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="fav in favorites"
        :key="fav.favorite_id"
        class="p-4 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer"
      >
        <!-- 숙소 이름 -->
        <h2 class="text-lg font-semibold">
          {{ fav.name || fav.accommodation_name }}
        </h2>

        <!-- 숙소 주소 -->
        <p class="text-sm text-gray-600">
          {{ fav.address || fav.accommodation_address }}
        </p>

        <!-- 지역 -->
        <p class="text-sm text-gray-500 mt-1">
          지역: {{ fav.region_city }}
        </p>

        <!-- 찜한 날짜 -->
        <p class="text-sm text-gray-400 mt-2">
          찜한 날짜:
          {{
            fav.favorited_at
              ? formatDate(fav.favorited_at)
              : fav.created_at
              ? formatDate(fav.created_at)
              : "날짜 없음"
          }}
        </p>

        <!-- 버튼 -->
        <div class="flex gap-2 mt-4">
          <button
            class="btn-primary flex-1 py-2"
            @click="goToDetail(fav.accommodation_id)"
          >
            자세히 보기
          </button>

          <button
            class="btn-outline flex-1 py-2 text-red-600 border-red-400 hover:bg-red-50"
            @click="removeFavoriteItem(fav.favorite_id)"
          >
            삭제
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { fetchMyFavorites, removeFavorite } from '../../services/favorite'
import { useRouter } from 'vue-router'

const favorites = ref([])
const loading = ref(true)
const router = useRouter()

function formatDate(str) {
  if (!str) return "날짜 없음"
  const d = new Date(str)
  return isNaN(d.getTime()) ? "날짜 없음" : d.toLocaleDateString()
}

async function loadFavorites() {
  try {
    const data = await fetchMyFavorites()

    console.log("📌 백엔드 찜 목록 응답:", data)

    favorites.value = data
  } catch (err) {
    console.error('찜 목록 불러오기 실패:', err)
    alert('찜 목록을 불러오는 중 오류가 발생했습니다.')
  } finally {
    loading.value = false
  }
}

async function removeFavoriteItem(favoriteId) {
  if (!confirm('찜 목록에서 삭제하시겠습니까?')) return

  try {
    await removeFavorite(favoriteId)
    alert('삭제되었습니다!')
    await loadFavorites()
  } catch (err) {
    console.error('찜 삭제 실패:', err)
    alert('삭제 중 오류가 발생했습니다.')
  }
}

function goToDetail(id) {
  router.push(`/rooms/${id}`)
}

onMounted(loadFavorites)
</script>

<style scoped>
.btn-primary {
  @apply bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition;
}
.btn-outline {
  @apply border rounded-lg font-semibold transition;
}
</style>
