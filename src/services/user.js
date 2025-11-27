// src/services/user.js
import api from './api'

// 내 정보 조회 (추가: GET /me)
export async function getMyInfo() {
  const res = await api.get('/me')
  return res.data
}

// 내 정보 수정 (PUT /me)
export async function updateMyInfo(payload) {
  // payload: { name, phone }
  const res = await api.put('/me', payload)
  return res.data
}
