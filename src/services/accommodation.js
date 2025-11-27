// src/services/accommodation.js
import api from "./api";

/**
 * 숙소 전체 목록 조회 (GET /accommodations)
 * 백엔드 응답 구조:
 * { page: 1, limit: 20, total_current: 20, data: [...] }
 */
export async function fetchAccommodations() {
  try {
    const res = await api.get("/accommodations");
    return res.data.data || [];
  } catch (err) {
    console.error("❌ 숙소 목록 조회 실패:", err);
    return [];
  }
}

/**
 * 숙소 상세 + 객실 목록 (GET /accommodations/:id)
 * 응답 구조:
 * { accommodation: {...}, rooms: [...] }
 */
export async function fetchAccommodationDetail(id) {
  try {
    const res = await api.get(`/accommodations/${id}`);

    console.log("📌 숙소 상세 API 응답:", res.data);

    return res.data; // { accommodation: {...}, rooms: [...] }
  } catch (err) {
    console.error(`❌ 숙소 상세 조회 실패 (ID: ${id}):`, err);
    return { accommodation: null, rooms: [] };
  }
}

/**
 * 인기 숙소 추천 (GET /recommend/popular)
 * 응답 구조:
 * [ { ... }, { ... } ]
 */
export async function fetchPopularAccommodations() {
  try {
    const res = await api.get("/recommend/popular");
    return res.data || [];
  } catch (err) {
    console.error("❌ 인기 숙소 조회 실패:", err);
    return [];
  }
}
