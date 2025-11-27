<template>
  <div class="p-4">
    <h2 class="text-xl font-bold">{{ roomTitle }}</h2>

    <div v-if="messages.length > 0" class="mt-4 space-y-2">
      <div v-for="m in messages" :key="m._id" class="p-2 border rounded">
        <p class="font-semibold">{{ m.senderId }}</p>
        <p>{{ m.content }}</p>
        <small class="text-gray-500">{{ formatTime(m.createdAt) }}</small>
      </div>
    </div>

    <div class="flex mt-4">
      <input
        v-model="newMessage"
        class="flex-1 border p-2 rounded"
        @keyup.enter="sendMessage"
        placeholder="메시지를 입력하세요..."
      />
      <button class="ml-2 px-4 py-2 bg-blue-500 text-white rounded" @click="sendMessage">
        전송
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import { useSocket } from "@/services/socket";
import chatAPI, { registerMember } from "@/services/chat-api";

// 라우트에서 roomId 추출
const route = useRoute();
const roomId = route.params.roomId;

// 로그인 유저 ID (이메일 사용)
const userId =
  localStorage.getItem("userEmail") || localStorage.getItem("userId");

// 상태
const roomTitle = ref("채팅방");
const messages = ref([]);
const newMessage = ref("");

const socket = useSocket();

// 시간 포맷
function formatTime(dateStr) {
  return new Date(dateStr).toLocaleTimeString();
}

// 메시지 불러오기
async function loadMessages() {
  const res = await chatAPI.get(`/rooms/${roomId}/messages`);
  messages.value = res.data;
}

// 메시지 전송
function sendMessage() {
  if (!newMessage.value.trim()) return;

  socket.emit("sendMessage", {
    roomId,
    senderId: userId,
    content: newMessage.value,
  });

  newMessage.value = "";
}

// ★ 서버에서 RoomMember 등록 필요
async function initRoomMember() {
  try {
    const info = await chatAPI.get(`/rooms/${roomId}`);
    const acId = info.data.accommodationId;

    await registerMember(roomId, {
      userId,
      accommodationId: acId,
      expiresAt: "2099-12-31T23:59:59.000Z",
    });

    console.log("RoomMember 등록 완료");
  } catch (err) {
    console.error("RoomMember 등록 실패", err);
  }
}

// 실시간 메시지 수신
socket.on("newMessage", (msg) => {
  if (msg.roomId === roomId) {
    messages.value.push(msg);
  }
});

onMounted(async () => {
  // 서버 권한 부여(입장 가능하게 만들기)
  await initRoomMember();

  // 방 제목 로드
  const info = await chatAPI.get(`/rooms/${roomId}`);
  roomTitle.value = info.data.isDM
    ? "DM 채팅"
    : `${info.data.accommodationId}번 숙소 채팅방`;

  // 이전 메시지 로드
  await loadMessages();

  // 방 입장
  socket.emit("joinRoom", { roomId });
});
</script>
