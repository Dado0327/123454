// src/services/chatApi.js
import axios from "axios";

// 🔥 환경 변수 (없으면 기본값)
const CHAT_API_URL =
  process.env.VUE_APP_CHAT_API_URL || "http://192.168.200.100:4000";

// Axios 인스턴스 생성
const chatApi = axios.create({
  baseURL: CHAT_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// 요청 디버깅
chatApi.interceptors.request.use(
  (config) => {
    console.log("📤 [Chat API Request]", config.method, config.url);
    return config;
  },
  (error) => {
    console.error("❌ [Chat API Request Error]", error);
    return Promise.reject(error);
  }
);

// 응답 디버깅
chatApi.interceptors.response.use(
  (res) => res,
  (error) => {
    console.error(
      "❌ [Chat API Response Error]",
      error.response?.data || error
    );
    return Promise.reject(error);
  }
);

/* ======================================================
   🔹 1) 채팅방 정보 가져오기
====================================================== */
export async function fetchRoomInfo(roomId) {
  const res = await chatApi.get(`/rooms/${roomId}`);
  return res.data;
}

/* ======================================================
   🔹 2) 채팅 메시지 불러오기
====================================================== */
export async function fetchRoomMessages(roomId) {
  const res = await chatApi.get(`/rooms/${roomId}/messages`);
  return res.data;
}

/* ======================================================
   🔹 3) 단체방 멤버 등록 (TTL 기반)
====================================================== */
export async function registerMember(roomId, body) {
  const res = await chatApi.post(`/rooms/${roomId}/members`, body);
  return res.data;
}

/* ======================================================
   🔹 4) 숙소 단체방 생성
====================================================== */
export async function createAccommodationRoom(accommodationId) {
  const res = await chatApi.post(`/rooms/accommodation`, {
    accommodationId,
  });
  return res.data;
}

// 기본 export
export default chatApi;
