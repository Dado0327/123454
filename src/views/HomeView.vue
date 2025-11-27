<template>
  <section class="container mt-6 space-y-14">

    <!-- Hero Section -->
    <div
      class="relative w-full h-[420px] rounded-3xl overflow-hidden shadow-hero hero-wrapper"
      @mousemove="onMouseMove"
      @mouseleave="resetHero"
    >
      <img
        :src="heroImage"
        alt="경주 풍경"
        class="absolute inset-0 w-full h-full object-cover hero-img"
        :style="imageStyle"
      />

      <div class="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/55"></div>

      <div
        class="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6"
        :style="textStyle"
      >
        <h1 class="hero-title">경주 여행을 더 특별하게</h1>
        <p class="hero-sub">한옥 · 펜션 · 게스트하우스 — 취향에 맞는 숙소를 찾아보세요.</p>
      </div>
    </div>

    <!-- 추천 숙소 (예약 많은 순) -->
    <header class="mt-12">
      <h2 class="text-2xl font-bold mb-2">🔥 추천 숙소 (예약 많은 순)</h2>
      <p class="text-gray-500">많은 사람들이 선택한 인기 숙소를 만나보세요.</p>
    </header>

    <div v-if="loadingPopular" class="text-center text-gray-500 py-16">
      추천 숙소를 불러오는 중입니다...
    </div>

    <div v-else-if="popularList.length === 0" class="text-center text-gray-400 py-16">
      추천할 숙소가 없습니다.
    </div>

    <!-- 추천 숙소 리스트 -->
    <div v-else class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div
          v-for="item in popularList.slice(0, visibleCount)"
          :key="item.accommodation_id"
          class="lux-card"
        >
          <div class="lux-img-wrapper">
            <img :src="getImage(item)" :alt="item.name" class="lux-img" />
            <div class="lux-img-glow"></div>
          </div>

          <div class="p-4 space-y-2">
            <h3 class="lux-title">{{ item.name }}</h3>

            <p class="text-sm text-gray-600">지역: {{ item.region_city }}</p>
            <p class="text-orange-600 font-semibold">최저가 {{ item.min_price.toLocaleString() }}원</p>

            <p class="text-sm text-gray-500">🔥 예약 {{ item.count }}건</p>

            <router-link
              :to="`/rooms/${item.accommodation_id}`"
              class="lux-link"
            >
              자세히 보기 →
            </router-link>
          </div>
        </div>
      </div>

      <!-- 더 보기 -->
      <div class="text-center mt-4" v-if="visibleCount < 8">
        <button
          @click="loadMore"
          class="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold shadow-md transition"
        >
          더 보기
        </button>
      </div>
    </div>

    <!-- 숙소 리스트 -->
    <header class="mt-16">
      <h2 class="text-2xl font-bold mb-2">숙소 리스트</h2>
      <p class="text-gray-500">경주의 다양한 숙소를 둘러보세요</p>
    </header>

    <div v-if="loading" class="text-center text-gray-500 py-16">
      숙소 정보를 불러오는 중입니다...
    </div>

    <div v-else-if="accommodations.length === 0" class="text-center text-gray-500 py-16">
      표시할 숙소가 없습니다.
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div
        v-for="item in accommodations"
        :key="item.accommodation_id"
        class="lux-card"
      >
        <div class="lux-img-wrapper">
          <img :src="getImage(item)" :alt="item.name" class="lux-img" />
          <div class="lux-img-glow"></div>
        </div>

        <div class="p-4 space-y-2">
          <h3 class="lux-title">{{ item.name }}</h3>
          <p class="lux-desc">{{ item.address }}</p>

          <div class="flex items-center justify-between pt-2 text-sm">
            <span class="text-gray-500">{{ item.region_city }} · 경주</span>
            <router-link
              :to="`/rooms/${item.accommodation_id}`"
              class="lux-link"
            >
              자세히 →
            </router-link>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup>
import { getRandomDummyImage } from '@/utils/dummyImages'
import { ref, onMounted } from 'vue'
import { fetchAccommodations, fetchPopularAccommodations } from '../services/accommodation'

// Hero 이미지
import heroImage from '@/assets/images/HeroSectionimg.jpg'

const typeMap = {
  "한옥" : "hanok",
  "펜션" : "pension",
  "글램핑" : "glamping",
  "풀빌라" : "poolvilla",
  "호텔" : "hotel"
}

function getImage(item) {
  const rawType = item.type || "호텔"
  const typeKey = typeMap[rawType] || "hotel"

  const url = item.main_image_url || item.image_url

  console.log("🔍 [DEBUG]", item.name, "→ DB URL:", url)

  // 1) 아예 값이 없으면 → 타입별 더미 이미지
  if (!url || url.trim() === "") {
    return getRandomDummyImage(typeKey)
  }

  // 2) Unsplash 랜덤 주소(더미용)면 → 우리 더미 이미지로 교체
  if (url.includes("unsplash.com")) {
    return getRandomDummyImage(typeKey)
  }

  // 3) http(s)로 시작하는 진짜 외부 URL이면 그대로 사용
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url
  }

  // 4) 프론트 public 폴더에 있는 실제 숙소 이미지 (/accommodations/...)
  if (url.startsWith("/accommodations/")) {
    return url 
  }

  // 5) 혹시 이상한 값이면 안전하게 더미로
  return getRandomDummyImage(typeKey)
}


const accommodations = ref([])
const loading = ref(true)

const popularList = ref([])
const loadingPopular = ref(true)

const visibleCount = ref(4)
function loadMore() {
  if (visibleCount.value < 8) visibleCount.value += 4
}

const imageStyle = ref({})
const textStyle = ref({})

function onMouseMove(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5

  imageStyle.value = {
    transform: `scale(1.08) translate(${x * 14}px, ${y * 10}px)`
  }

  textStyle.value = {
    transform: `translate(${x * 10}px, ${y * 6}px)`
  }
}

function resetHero() {
  imageStyle.value = { transform: 'scale(1.02)' }
  textStyle.value = { transform: 'translate(0, 0)' }
}

function shuffle(array) {
  return array
    .map(v => ({ v, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(a => a.v)
}

onMounted(async () => {
  try {
    const data = await fetchAccommodations()
    accommodations.value = shuffle(data).slice(0, 12)

    const popular = await fetchPopularAccommodations()
    popularList.value = popular
  } catch (err) {
    console.error("숙소 불러오기 오류:", err)
  } finally {
    loading.value = false
    loadingPopular.value = false
  }

  imageStyle.value = { transform: "scale(1.02)" }
})
</script>

<style scoped>

.lux-card {
  @apply rounded-2xl bg-white border border-gray-100 transition-all duration-300;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
}
.lux-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.22);
}

.lux-img-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: 1rem 1rem 0 0;
}

.lux-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  transition: transform 0.45s ease;
}

.lux-card:hover .lux-img {
  transform: scale(1.12);
}

.lux-img-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top, rgba(255, 255, 255, 0.25), transparent 70%);
  opacity: 0;
  transition: opacity 0.35s ease;
}
.lux-card:hover .lux-img-glow {
  opacity: 1;
}

.lux-title {
  font-weight: 700;
  font-size: 1.15rem;
  color: #1f2937;
}

.lux-desc {
  font-size: 0.95rem;
  color: #6b7280;
  line-height: 1.4;
}

.lux-link {
  font-weight: 600;
  color: #ea580c;
  transition: 0.2s;
}
.lux-link:hover {
  text-decoration: underline;
  color: #c2410c;
}

.hero-title {
  font-size: clamp(2.6rem, 3.6vw, 4rem);
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.25;
  color: #ffffff;
  text-shadow:
    0 10px 35px rgba(0, 0, 0, 0.55),
    0 4px 12px rgba(0, 0, 0, 0.45);
  animation: fadeUp 1s ease-out forwards;
  opacity: 0;
}

.hero-sub {
  margin-top: 1rem;
  font-size: clamp(1.15rem, 1.5vw, 1.5rem);
  font-weight: 400;
  color: #f8f9fa;
  opacity: 0.9;
  letter-spacing: 0.03em;
  text-shadow:
    0 8px 28px rgba(0, 0, 0, 0.6),
    0 3px 10px rgba(0, 0, 0, 0.4);
  animation: fadeUp 1.3s ease-out forwards;
  opacity: 0;
}

@keyframes fadeUp {
  from {
    transform: translateY(14px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
