import api from './api'

// 예약하기 (POST /reservations)
export async function createReservation(payload) {
  // payload: { room_type_id, checkin_date, checkout_date, total_price }
  const res = await api.post('/reservations', payload)
  return res.data
}

// 예약 취소 (DELETE /reservations/:id)
export async function cancelReservation(id) {
  const res = await api.delete(`/reservations/${id}`)
  return res.data
}

// 내 예약 목록 (GET /me/reservations)
export async function fetchMyReservations() {
  const res = await api.get('/me/reservations')
  return res.data // MyReservation[]
}
