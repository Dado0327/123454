// src/services/auth.js
import api from './api'

// 회원가입
export async function register(payload) {
  const res = await api.post('/auth/register', payload)
  return res.data
}

// 로그인
export async function login(username, password) {
  const res = await api.post('/auth/login', { username, password })
  const data = res.data

  // 토큰 저장 (api.js가 사용하는 키 이름으로 통일!)
  if (data.accessToken) {
    localStorage.setItem('accessToken', data.accessToken)
  }

  // 필요하면 사용자 이름 저장
  if (data.username) {
    localStorage.setItem('username', data.username)
  }

  return data
}

// 로그아웃
export function logout() {
  localStorage.removeItem('accessToken')
  localStorage.removeItem('username')
}

// 현재 로그인 유저 이름
export function getCurrentUsername() {
  return localStorage.getItem('username')
}

// 로그인 여부 확인
export function isLoggedIn() {
  return !!localStorage.getItem('accessToken')
}
