import api from './api'

// 🔹 찜 등록
export async function addFavorite(accommodationId) {
  const res = await api.post('/favorites', { accommodation_id: accommodationId })
  return res.data
}

// 🔹 찜 삭제(특정 favorite_id)
export async function removeFavorite(favoriteId) {
  const res = await api.delete(`/favorites/${favoriteId}`)
  return res.data
}

// 🔹 내 찜 목록 조회
export async function fetchMyFavorites() {
  const res = await api.get('/me/favorites')
  return res.data
}
