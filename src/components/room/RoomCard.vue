<script setup>
const props = defineProps({
  room: {
    type: Object,
    required: true
  }
})

// public/images/default-hotel.jpg 에 기본 이미지 파일 넣어줘!
const defaultImage = '/accommodations/default-hotel.png'
</script>

<template>
  <div
    class="border rounded-xl shadow bg-white hover:shadow-lg transition cursor-pointer overflow-hidden"
    @click="$router.push(`/rooms/${props.room.accommodation_id}`)"
  >

    <!-- 숙소 이미지 -->
    <img
      :src="props.room.main_image_url || defaultImage"
      alt="숙소 이미지"
      class="w-full h-40 object-cover bg-gray-100"
      @error="e => (e.target.src = defaultImage)"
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

