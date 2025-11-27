<template>
  <section class="w-full" v-if="accommodation">
    
    <!-- 히어로 이미지 -->
    <div
      class="w-full h-72 rounded-xl bg-cover bg-center shadow"
      :style="`background-image: url('${accommodation.main_image_url || defaultImage}')`"
    ></div>

    <!-- 상단 정보 -->
    <div class="container mt-10 flex flex-col lg:flex-row justify-between gap-10">
      <div class="flex-1 space-y-3">
        <h1 class="text-3xl font-bold">{{ accommodation.name }}</h1>
        <p class="text-gray-600">{{ accommodation.address }}</p>
        <p class="text-sm text-gray-500">지역: {{ accommodation.region_city }}</p>

        <!-- 평균 평점 -->
        <div class="flex items-center gap-2 mt-3">
          <span class="text-yellow-400 text-2xl">
            <span v-for="n in avgRating" :key="'s'+n">★</span>
            <span v-for="n in 5 - avgRating" :key="'d'+n" class="text-gray-300">★</span>
          </span>
          <span class="text-gray-600">({{ avgRating }}점)</span>
        </div>
      </div>

      <div class="flex flex-col gap-3 w-full lg:w-52">
        <button
          :class="isFavorite ? 'btn-cancel' : 'btn-primary'"
          class="w-full py-2 rounded-xl"
          @click="toggleFavorite"
        >
          {{ isFavorite ? '찜 취소' : '찜하기' }}
        </button>

        <button class="btn-outline w-full py-2 rounded-xl" @click="startChat">
          숙소 채팅하기
        </button>
      </div>
    </div>

    <!-- 지도 -->
    <div class="container mt-12">
      <h2 class="text-xl font-semibold mb-4">숙소 위치</h2>
      <div id="map" class="w-full h-72 rounded-xl border shadow-sm"></div>
    </div>

    <!-- 객실 목록 -->
    <div class="container mt-12">
      <h2 class="text-xl font-semibold mb-4">객실 목록</h2>

      <div v-if="rooms.length === 0" class="text-gray-500">
        등록된 객실이 없습니다.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="room in rooms"
          :key="room.room_type_id"
          class="p-5 rounded-xl border border-gray-200 shadow-sm bg-white"
        >
          <h3 class="text-lg font-semibold mb-1">{{ room.name }}</h3>
          <p class="text-gray-600 text-sm mb-3">
            1박 기준 {{ room.base_price_per_night.toLocaleString() }}원
          </p>

          <button class="btn-primary w-full py-2 mt-2 rounded-xl" @click="goReserve(room.room_type_id)">
            이 객실 예약하기
          </button>
        </div>
      </div>
    </div>

    <!-- 리뷰 작성 -->
    <div class="container mt-16">
      <h2 class="text-xl font-semibold mb-4">리뷰 작성하기</h2>

      <div class="flex items-center gap-2 mb-3">
        <span class="font-semibold">별점:</span>

        <div class="flex gap-1">
          <span
            v-for="n in 5"
            :key="n"
            class="cursor-pointer text-3xl"
            :class="n <= rating ? 'text-yellow-400' : 'text-gray-300'"
            @click="rating = n"
          >
            ★
          </span>
        </div>
        <span class="text-sm text-gray-500 ml-2">{{ rating }}점</span>
      </div>

      <textarea
        v-model="reviewText"
        class="w-full border rounded-xl p-4 h-32"
        placeholder="숙소 후기를 작성해주세요."
      ></textarea>

      <button class="btn-primary mt-4 px-6 py-2 rounded-xl" @click="submitReview">
        리뷰 등록
      </button>
    </div>

    <!-- 리뷰 목록 -->
    <div class="container mt-16">
      <h2 class="text-xl font-semibold mb-4">리뷰</h2>

      <div v-if="visibleReviews.length === 0" class="text-gray-500">
        등록된 리뷰가 없습니다.
      </div>

      <div class="space-y-5">
        <div
          v-for="rev in visibleReviews"
          :key="rev.review_id"
          class="p-4 border rounded-xl bg-white shadow-sm"
        >
          <!-- 닉네임 + 기본 이름 -->
          <p class="font-medium text-lg">
            {{ rev.nickname || rev.user_name || "익명 사용자" }}
          </p>

          <!-- 별점 -->
          <p class="text-yellow-400 text-lg leading-none">
            <span v-for="n in rev.rating" :key="'x'+n">★</span>
            <span v-for="n in 5 - rev.rating" :key="'y'+n" class="text-gray-300">★</span>
          </p>

          <!-- 내용 -->
          <p v-if="editTarget !== rev.review_id" class="text-gray-600 text-sm mt-2">
            {{ rev.content }}
          </p>

          <textarea v-else v-model="editText" class="w-full border rounded-xl p-3 mt-3"></textarea>

          <!-- 작성일 -->
          <p class="text-xs text-gray-400 mt-1">
            {{ formatDate(rev.created_at) }}
          </p>

          <!-- 수정/삭제 버튼 -->
          <div v-if="rev.user_email === currentUserEmail" class="flex gap-3 mt-3">
            <button
              class="text-blue-500 text-sm"
              v-if="editTarget !== rev.review_id"
              @click="startEdit(rev)"
            >
              수정
            </button>
            <button
              class="text-red-500 text-sm"
              v-if="editTarget !== rev.review_id"
              @click="deleteReview(rev.review_id)"
            >
              삭제
            </button>

            <!-- 수정 중일 때 -->
            <button
              class="text-blue-600 text-sm"
              v-if="editTarget === rev.review_id"
              @click="saveEdit(rev.review_id)"
            >
              저장
            </button>
            <button
              class="text-gray-500 text-sm"
              v-if="editTarget === rev.review_id"
              @click="cancelEdit"
            >
              취소
            </button>
          </div>
        </div>
      </div>

      <!-- 더보기 버튼 -->
      <div class="text-center mt-6" v-if="visibleCount < allReviews.length">
        <button
          class="btn-outline px-6 py-2 rounded-xl"
          @click="loadMore"
        >
          더보기
        </button>
      </div>
    </div>

  </section>

  <section v-else class="container mt-10 text-center text-gray-500">
    숙소 정보를 불러오는 중입니다...
  </section>
</template>

<script setup>
/* global kakao */
import { ref, onMounted, computed, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";

import { fetchAccommodationDetail } from "../services/accommodation";
import { fetchMyFavorites, addFavorite, removeFavorite } from "../services/favorite";
import { fetchReviews, postReview, updateReview, deleteReviewById } from "../services/review";
import { createAccommodationRoom } from "../services/chat";

const route = useRoute();
const router = useRouter();

const accommodation = ref(null);
const rooms = ref([]);
const defaultImage =
  "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1?auto=format&fit=crop&w=800&q=80";

const isFavorite = ref(false);
const favoriteId = ref(null);

const reviewText = ref("");
const rating = ref(0);

const currentUserEmail = localStorage.getItem("userEmail");

/* 전체 리뷰 + 화면 표시 리뷰 */
const allReviews = ref([]);
const visibleReviews = ref([]);
const visibleCount = ref(5);

/* 수정 관련 */
const editTarget = ref(null);
const editText = ref("");

/* 평균 평점 계산 */
const avgRating = computed(() => {
  if (allReviews.value.length === 0) return 0;
  const total = allReviews.value.reduce((sum, r) => sum + r.rating, 0);
  return Math.round(total / allReviews.value.length);
});

function formatDate(date) {
  return new Date(date).toLocaleDateString();
}

/* ============================
    Kakao Script 로드
============================ */
function loadKakaoScript() {
  return new Promise((resolve) => {
    if (window.kakao && window.kakao.maps) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src =
      "https://dapi.kakao.com/v2/maps/sdk.js?appkey=c2bafd446875e20277b81e1ff5470224&libraries=services";
    script.onload = () => resolve();
    document.head.appendChild(script);
  });
}

/* ============================
      지도 표시
============================ */
async function loadKakaoMap() {
  await nextTick();

  if (!accommodation.value) return;

  const lat =
    accommodation.value.latitude ??
    accommodation.value.lat ??
    accommodation.value.y;

  const lng =
    accommodation.value.longitude ??
    accommodation.value.lng ??
    accommodation.value.x;

  if (!lat || !lng) {
    console.error("지도 좌표 없음");
    return;
  }

  const container = document.getElementById("map");
  if (!container) return;

  const position = new kakao.maps.LatLng(lat, lng);

  const map = new kakao.maps.Map(container, {
    center: position,
    level: 3,
  });

  const marker = new kakao.maps.Marker({
    position,
    map,
  });

  const info = new kakao.maps.InfoWindow({
    content: `<div style="padding:6px 0; font-size:14px;">${accommodation.value.name}</div>`,
  });

  info.open(map, marker);
}

/* ============================
   상세 정보 로드
============================ */
onMounted(async () => {
  const id = Number(route.params.id);

  try {
    const data = await fetchAccommodationDetail(id);
    accommodation.value = data.accommodation;
    rooms.value = data.rooms || [];

    const favorites = await fetchMyFavorites();
    const found = favorites.find((f) => f.accommodation_id === id);
    if (found) {
      isFavorite.value = true;
      favoriteId.value = found.favorite_id;
    }

    await loadReviews();

    await loadKakaoScript();
    loadKakaoMap();
  } catch (err) {
    console.error("숙소 상세 오류:", err);
  }
});

/* ============================
      찜 기능
============================ */
async function toggleFavorite() {
  if (isFavorite.value) {
    await removeFavorite(favoriteId.value);
    isFavorite.value = false;
    favoriteId.value = null;
  } else {
    const res = await addFavorite(accommodation.value.accommodation_id);
    
    favoriteId.value = res.favorite_id;
    
    isFavorite.value = true;
  }
}

/* ============================
      예약 이동
============================ */
function goReserve(roomTypeId) {
  router.push({
    path: "/reserve",
    query: {
      accommodationId: accommodation.value.accommodation_id,
      roomTypeId,
    },
  });
}

/* ============================
    리뷰 로드 (페이지 X)
============================ */
async function loadReviews() {
  const id = Number(route.params.id);
  const res = await fetchReviews(id);

  allReviews.value = res.sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );

  visibleReviews.value = allReviews.value.slice(0, visibleCount.value);
}

/* ============================
      더보기
============================ */
function loadMore() {
  visibleCount.value += 5;
  visibleReviews.value = allReviews.value.slice(0, visibleCount.value);
}

/* ============================
      리뷰 작성
============================ */
async function submitReview() {
  if (!rating.value) return alert("별점을 선택하세요!");
  if (!reviewText.value.trim()) return alert("내용을 입력하세요!");

  try {
    await postReview({
      accommodation_id: accommodation.value.accommodation_id,
      content: reviewText.value,
      rating: rating.value,
    });

    reviewText.value = "";
    rating.value = 0;

    await loadReviews();
  } catch (err) {
    alert("리뷰 등록 실패");
  }
}

/* ============================
      리뷰 수정
============================ */
function startEdit(rev) {
  editTarget.value = rev.review_id;
  editText.value = rev.content;
}

function cancelEdit() {
  editTarget.value = null;
  editText.value = "";
}

async function saveEdit(id) {
  try {
    await updateReview(id, editText.value);

    const target = allReviews.value.find((r) => r.review_id === id);
    if (target) target.content = editText.value;

    cancelEdit();
    alert("수정 완료!");
  } catch {
    alert("수정 실패");
  }
}

/* ============================
      리뷰 삭제
============================ */
async function deleteReview(id) {
  if (!confirm("정말 삭제할까요?")) return;

  try {
    await deleteReviewById(id);
    allReviews.value = allReviews.value.filter((r) => r.review_id !== id);
    visibleReviews.value = allReviews.value.slice(0, visibleCount.value);
    alert("삭제되었습니다!");
  } catch {
    alert("삭제 실패");
  }
}

/* ============================
      채팅방 생성
============================ */
async function startChat() {
  try {
    const room = await createAccommodationRoom(
      Number(accommodation.value.accommodation_id)
    );

    // ⭐ accommodationId를 쿼리로 같이 전달
    router.push({
      path: `/chat/${room._id}`,
      query: {
        accommodationId: Number(accommodation.value.accommodation_id),
      },
    });
  } catch {
    alert("채팅 생성 실패");
  }
}
</script>

<style scoped>
.btn-primary {
  @apply bg-orange-500 text-white font-semibold hover:bg-orange-600 transition;
}
.btn-cancel {
  @apply bg-orange-200 text-orange-700 font-semibold hover:bg-orange-300 transition;
}
.btn-outline {
  @apply border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition;
}
</style>
