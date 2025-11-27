<script setup>
import { getImage } from '@/utils/getImage'

const props = defineProps({
  room: {
    type: Object,
    required: true
  }
})

const defaultImage = '/accommodations/default-hotel.png'
</script>

<template>
  <div
    class="border rounded-xl shadow bg-white hover:shadow-lg transition cursor-pointer overflow-hidden"
    @click="$router.push(`/rooms/${props.room.accommodation_id}`)"
  >

    <!-- 숙소 이미지 -->
    <img
      :src="getImage(props.room)"
      alt="숙소 이미지"
      class="w-full h-40 object-cover bg-gray-100"
      @error="e => (console.log('❌ 이미지 로딩 실패:', getImage(props.room)), e.target.src = defaultImage)"
    />

    <!-- 숙소 내용 -->
    <div class="p-4 space-y-1">
      <h2 class="text-lg font-semibold text-gray-800 truncate">
        {{ props.room.name || '숙소 이름' }}
      </h2>

      <p class="text-sm text-gray-600 truncate">
        {{ props.room.address || '주소 정보 없음' }}
      </p>

      <p class="text-xs text-gray-500">
        지역: {{ props.room.region_city || '미정' }}
      </p>

      <p class="mt-2 text-orange-500 font-semibold">
        자세히 보기 →
      </p>
    </div>
  </div>
</template>

<style scoped>
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>

