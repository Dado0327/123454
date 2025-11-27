// src/services/recent.js
import api from "./api"

// 🔥 최근 본 숙소 저장 기능 제거 (백엔드에 없음)
// 필요하면 백엔드에서 POST 추가해야 함

// ⭐ 최근 본 숙소 목록 조회 (GET /users/recent)
export function fetchRecentViews() {
  return api.get("/users/recent")
    .then(res => res.data)
}
