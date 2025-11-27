<template>
  <section class="container max-w-3xl mx-auto py-6 h-[calc(100vh-80px)] flex flex-col">

    <!-- 상단 헤더 -->
    <header class="flex items-center border-b pb-3 mb-4">
      <button @click="router.back()" class="text-2xl">← </button>
      <h2 class="text-xl font-semibold ml-2">{{ roomTitle }}</h2>
    </header>

    <!-- 메시지 목록 -->
    <div
      ref="chatBox"
      class="flex-1 overflow-y-auto px-2 space-y-4 pb-4 bg-gray-50 rounded-xl border"
    >
      <MessageBubble
        v-for="msg in messages"
        :key="msg._id"
        :message="msg"
        :mine="String(msg.senderId) === String(currentUserId)"
      />
    </div>

    <!-- 입력창 -->
    <ChatInput @send="sendMessage" />
  </section>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";

import api from "../services/api";

/* 채팅 관련 */
import { socket, joinRoom, sendMessage as sendSocketMessage } from "../services/chatSocket";
import { fetchRoomInfo, fetchRoomMessages, registerMember } from "../services/chat-api";

/* 컴포넌트 */
import MessageBubble from "../components/chat/MessageBubble.vue";
import ChatInput from "../components/chat/ChatInput.vue";

const route = useRoute();
const router = useRouter();

const roomId = route.params.roomId;
const accommodationId = Number(route.query.accommodationId); // 단체방일 때 필요함

/* 메시지, 유저 */
const messages = ref([]);
const user = JSON.parse(localStorage.getItem("user"));
const currentUserId = user?.userId;  // 숫자 ID 사용

/* 제목 */
const roomTitle = ref("채팅방");

/* 스크롤 */
const chatBox = ref(null);
function scrollToBottom() {
  nextTick(() => {
    if (chatBox.value) chatBox.value.scrollTop = chatBox.value.scrollHeight;
  });
}

onMounted(async () => {
  /* ======================================================
     0) RoomMember 등록 (체크인 만료 방지)
  ====================================================== */
  try {
    if (!currentUserId) {
      console.warn("⚠ userId 없음 → 멤버 등록 스킵");
    } else {
      await registerMember(roomId, {
        userId: currentUserId,
        accommodationId: accommodationId || null, // null 허용
        expiresAt: "2099-12-31T23:59:59.000Z"
      });
      console.log("✅ RoomMember 등록 완료");
    }
  } catch (err) {
    console.error("❌ RoomMember 등록 실패:", err);
  }

/* ======================================================
     1) 채팅방 정보 → 제목 설정
====================================================== */
const roomInfo = await fetchRoomInfo(roomId);

// ⭐ 백엔드 오타 accomodationId 대응
const accId = roomInfo.accomodationId || roomInfo.accommodationId;

if (!roomInfo.isDM) {
  // ⭐ 단체 채팅 → 숙소 이름 가져오기
  if (accId) {
    try {
      const accRes = await api.get(`/accommodations/${accId}`);
      roomTitle.value = accRes.data?.accommodation?.name || "숙소 채팅방";
    } catch (e) {
      console.error("숙소 이름 불러오기 실패:", e);
      roomTitle.value = "숙소 채팅방";
    }
  } else {
    console.warn("⚠ accommodationId 없음 → 단체방인데 숙소 ID 없음");
    roomTitle.value = "단체 채팅방";
  }

} else {
  // ⭐ DM 채팅
  const targetId = roomInfo.participants.find(id => String(id) !== String(currentUserId));

  if (targetId) {
    const userRes = await api.get(`/users/${targetId}`);
    roomTitle.value = `${userRes.data.name} 님과의 대화`;
  } else {
    roomTitle.value = "1:1 대화";
  }
}

  /* ======================================================
     2) 이전 메시지 로드
  ====================================================== */
  messages.value = await fetchRoomMessages(roomId);
  scrollToBottom();

  /* ======================================================
     3) 방 입장
  ====================================================== */
  joinRoom(roomId);

  /* ======================================================
     4) 실시간 메시지 수신
  ====================================================== */
  socket.on("newMessage", msg => {
    messages.value.push(msg);
    scrollToBottom();
  });

  socket.on("errorMessage", err => {
    console.warn("❌ SOCKET ERROR:", err);
    alert(err.message);
  });
});

/* ======================================================
   메시지 전송
====================================================== */
function sendMessage(text) {
  if (!text.trim()) return;
  sendSocketMessage(roomId, currentUserId, text);
}
</script>
