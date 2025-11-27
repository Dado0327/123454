// src/services/review.js
import api from "./api";


// ⭐ 리뷰 목록 조회 (백엔드 API에 맞게 수정됨)
export function fetchReviews(accommodationId, page = 1) {
  return api
    .get(`/accommodations/${accommodationId}/reviews?page=${page}`)
    .then((res) => res.data);
}


// ⭐ 리뷰 등록
export function postReview(data) {
  return api
    .post("/reviews", data)
    .then((res) => res.data);
}


// ⭐ 리뷰 수정 (POST /reviews/:id)
export function updateReview(reviewId, updatedData) {
  return api
    .post(`/reviews/${reviewId}`, updatedData)
    .then((res) => res.data);
}


// ⭐ 리뷰 삭제 (DELETE /reviews/:id)
export function deleteReviewById(reviewId) {
  return api
    .delete(`/reviews/${reviewId}`)
    .then((res) => res.data);
}
