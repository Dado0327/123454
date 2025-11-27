// src/services/chatSocket.js
import { io } from "socket.io-client";

// 🔥 소켓 서버 URL (.env.local에서 설정)
const SOCKET_URL = process.env.VUE_APP_CHAT_SOCKET_URL;

// 현재 저장된 토큰 가져오는 함수
function getAccessToken() {
  return localStorage.getItem("accessToken");
}

// 소켓 초기화 (⚠ 토큰 반드시 포함)
export const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  autoConnect: true,
  auth: {
    token: getAccessToken()
  }
});

// 🔥 토큰이 갱신되면 소켓에도 자동 반영
export function updateSocketToken() {
  socket.auth.token = getAccessToken();
  socket.connect(); // 재연결
}

// 🔥 연결 여부 확인용 로그
socket.on("connect", () => {
  console.log("🔌 소켓 연결 성공!", socket.id);
  console.log("📌 전송된 토큰:", socket.auth.token);
});

socket.on("connect_error", (err) => {
  console.error("❌ 소켓 연결 실패:", err.message);
});

// =========================
//       방 입장
// =========================
export function joinRoom(roomId) {
  socket.emit("joinRoom", { roomId });
}

// =========================
//     메시지 전송
// =========================
export function sendMessage(roomId, content , senderId) {
  socket.emit("sendMessage", {
    roomId,
    content,
    senderId
  });
}
