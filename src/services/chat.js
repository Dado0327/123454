// src/services/chat.js
import chatApi from "./chat-api";

/* ===========================================
   🔥 1) 숙소 단체 채팅방 생성 or 조회
   POST /rooms/accommodation
=========================================== */
export async function createAccommodationRoom(accommodationId) {
  const res = await chatApi.post("/rooms/accommodation", {
    accommodationId
  });

  return res.data;
}

/* ===========================================
   🔥 2) DM 채팅방 생성 or 조회
   POST /rooms/dm
=========================================== */
export async function createDMRoom(targetUserId) {
  const userId = localStorage.getItem("userId");

  const res = await chatApi.post("/rooms/dm", {
    userId1: String(userId),
    userId2: String(targetUserId)
  });

  return res.data;
}

/* ===========================================
   🔥 3) 특정 채팅방 메시지 조회
   GET /rooms/:roomId/messages
=========================================== */
export async function fetchRoomMessages(roomId) {
  const res = await chatApi.get(`/rooms/${roomId}/messages`);
  return res.data;
}

/* ===========================================
   🔥 4) 특정 채팅방 정보 조회
   GET /rooms/:roomId
=========================================== */
export async function fetchRoomInfo(roomId) {
  const res = await chatApi.get(`/rooms/${roomId}`);
  return res.data;
}

/* ===========================================
   Default export
=========================================== */
export default {
  createAccommodationRoom,
  createDMRoom,
  fetchRoomMessages,
  fetchRoomInfo
};
