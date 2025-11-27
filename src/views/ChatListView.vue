<template>
  <section class="container max-w-2xl mx-auto py-10">
    <h2 class="text-2xl font-bold mb-6">내 채팅방</h2>

    <div v-if="loading" class="text-gray-500 text-center py-10">
      채팅방을 불러오는 중...
    </div>

    <div v-else-if="rooms.length === 0" class="text-center text-gray-400 py-10">
      참여한 채팅방이 없습니다.
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="room in rooms"
        :key="room._id"
        class="p-4 border rounded-xl cursor-pointer hover:bg-gray-50"
        @click="goRoom(room._id)"
      >
        <p class="font-semibold">
          {{ room.accommodationId ? '숙소 단체방 #' + room.accommodationId : 'DM 채팅' }}
        </p>
        <p class="text-sm text-gray-500">
          참여자: {{ room.participants.join(', ') }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { fetchMyChatRooms } from '../services/chat'

const rooms = ref([])
const loading = ref(true)
const router = useRouter()

onMounted(async () => {
  try {
    rooms.value = await fetchMyChatRooms()
  } catch (err) {
    console.error('채팅방 목록 오류:', err)
  } finally {
    loading.value = false
  }
})

function goRoom(roomId) {
  router.push(`/chat/${roomId}`)
}
</script>
