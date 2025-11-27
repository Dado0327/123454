import { createRouter, createWebHistory } from 'vue-router'

// ===== 페이지 컴포넌트 =====
const HomeView = () => import('../views/HomeView.vue')
const RoomsView = () => import('../views/RoomsView.vue')
const RoomDetailView = () => import('../views/RoomDetailView.vue')   // 🔥 수정됨

const LoginView = () => import('../views/LoginView.vue')
const RegisterView = () => import('../views/RegisterView.vue')

const ForgotPasswordView = () => import('../views/ForgotPasswordView.vue')

// 예약
const ReservationView = () => import('../views/ReservationView.vue')

// ===== 마이페이지 =====
const MyPageLayout = () => import('../views/mypage/MyPageLayout.vue')
const MyInfoView = () => import('../views/mypage/MyInfoView.vue')
const MyInfoEditView = () => import('../views/mypage/MyInfoEditView.vue')
const MyPasswordEditView = () => import('../views/mypage/MyPasswordEditView.vue')
const MyReservationsView = () => import('../views/mypage/MyReservationsView.vue')
const MyHistoryView = () => import('../views/mypage/MyHistoryView.vue')
const MyFavoritesView = () => import('../views/mypage/MyFavoritesView.vue')
const MyRecentView = () => import('../views/mypage/MyRecentView.vue')

// ===== 채팅 =====
const ChatListView = () => import('../views/ChatListView.vue')
const ChatRoomView = () => import('../views/ChatRoomView.vue')

const router = createRouter({
  history: createWebHistory(),

  routes: [
    { path: '/', name: 'home', component: HomeView },

    { path: '/rooms', name: 'rooms', component: RoomsView },
    { path: '/rooms/:id', name: 'room-detail', component: RoomDetailView },   // 🔥 수정됨

    { path: '/login', name: 'login', component: LoginView },
    { path: '/register', name: 'register', component: RegisterView },

    { path: '/forgot-password', name: 'forgot-password', component: ForgotPasswordView },

    // ===== 예약 =====
    {
      path: '/reserve',
      name: 'reserve',
      component: ReservationView,
      meta: { requiresAuth: true }
    },

    // ===== 마이페이지 =====
    {
      path: '/mypage',
      component: MyPageLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', name: 'mypage', component: MyInfoView },
        { path: 'info/edit', name: 'mypage-info-edit', component: MyInfoEditView },
        { path: 'password', name: 'mypage-password', component: MyPasswordEditView },
        { path: 'reservations', name: 'mypage-reservations', component: MyReservationsView },
        { path: 'history', name: 'mypage-history', component: MyHistoryView },
        { path: 'favorites', name: 'mypage-favorites', component: MyFavoritesView },
        { path: 'recent', name: 'mypage-recent', component: MyRecentView },
      ]
    },

    // ===== 채팅 =====
    {
      path: '/chat',
      name: 'chat-list',
      component: ChatListView,
      meta: { requiresAuth: true }
    },
    {
      path: '/chat/:roomId',
      name: 'chat-room',
      component: ChatRoomView,
      meta: { requiresAuth: true }
    },
  ],

  scrollBehavior() {
    return { top: 0 }
  }
})

// 🔐 인증 가드
router.beforeEach(async (to, from, next) => {
  if (!to.meta.requiresAuth) return next()

  const accessToken = localStorage.getItem('accessToken')

  if (!accessToken) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }

  next()
})

export default router
