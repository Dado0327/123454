// src/services/api.js
import axios from "axios";
import router from "../router";

const BASE_URL = process.env.VUE_APP_API_BASE_URL;

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: false,
});

/* ======================================================
   1) 요청 시 Access Token 자동 첨부
====================================================== */

// 인증이 필요한 API 경로
const AUTH_URLS = [
  "/auth/session",
  "/auth/refresh",
  "/me",
  "/favorites",
  "/favorite",
  "/reservations",
  "/reservation",
  "/mypage",
  "/chat",
  "/reserve",
  "/users",
  "/accommodations",
  "/reviews"
];

// 요청 인터셉터
api.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem("accessToken");

  // 로그인/회원가입 요청에 Authorization 제외
  if (
    config.url.includes("/login") ||
    config.url.includes("/auth/login") ||
    config.url.includes("/register") ||
    config.url.includes("/auth/register")
  ) {
    return config;
  }

  // 인증 필요한 요청에 AccessToken 추가
  if (accessToken && AUTH_URLS.some((url) => config.url.startsWith(url))) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

/* ======================================================
   2) 응답 인터셉터 - AccessToken 자동 재발급
====================================================== */

let isRefreshing = false;
let queue = [];

api.interceptors.response.use(
  (res) => res,

  async (error) => {
    const original = error.config;
    const status = error.response?.status;

    // 로그인/회원가입 · refresh 자체는 재시도 금지
    if (
      original?.url?.includes("/login") ||
      original?.url?.includes("/auth/login") ||
      original?.url?.includes("/register") ||
      original?.url?.includes("/auth/register") ||
      original?.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    // 비밀번호 변경은 refresh 불가
    if (original?.url?.includes("/me/password") && status === 401) {
      return Promise.reject(error);
    }

    /* ======================================================
       ⭐ AccessToken 만료 처리
    ======================================================= */
    if (status === 401 && !original._retry) {
      original._retry = true;

      const refreshToken = localStorage.getItem("refreshToken");

      if (!refreshToken) {
        console.warn("❌ RefreshToken 없음 → 로그인 필요");

        if (router.currentRoute.value.meta.requiresAuth) {
          localStorage.clear();
          router.push("/login");
        }
        return Promise.reject(error);
      }

      // 이미 다른 refresh 진행 중이라면 큐에 저장
      if (isRefreshing) {
        return new Promise((resolve) => {
          queue.push((newToken) => {
            original.headers.Authorization = `Bearer ${newToken}`;
            resolve(api(original));
          });
        });
      }

      isRefreshing = true;

      try {
        // 🔥 수정된 부분 → RefreshToken을 header로 전송!
        const res = await axios.post(
          `${BASE_URL}/auth/refresh`,
          {},
          {
            headers: {
              Authorization: `Bearer ${refreshToken}`,
            },
          }
        );

        const newAccessToken = res.data.accessToken;

        // 새 accessToken 저장
        localStorage.setItem("accessToken", newAccessToken);

        // 큐 처리 (대기 중인 요청들 재실행)
        queue.forEach((cb) => cb(newAccessToken));
        queue = [];
        isRefreshing = false;

        // 실패했던 original 요청 재전송
        original.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(original);

      } catch (err) {
        console.error("❌ RefreshToken 만료 → 로그인 필요");
        localStorage.clear();

        if (router.currentRoute.value.meta.requiresAuth) {
          router.push("/login");
        }

        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
