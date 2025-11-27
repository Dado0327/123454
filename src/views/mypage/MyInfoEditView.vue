<template>
  <section class="container mx-auto mt-10 p-6 bg-white rounded-xl shadow space-y-6">

    <h1 class="text-2xl font-bold">내 정보 수정</h1>

    <!-- 로딩 -->
    <div v-if="loading" class="text-gray-500 text-center py-10">
      정보를 불러오는 중입니다...
    </div>

    <!-- 수정 폼 -->
    <form v-else class="space-y-5" @submit.prevent="submitForm">

      <!-- 이름 -->
      <div>
        <label class="font-semibold block mb-1">이름</label>
        <input
          v-model="form.name"
          type="text"
          class="input w-full border rounded-lg px-3 py-2"
        />
      </div>

      <!-- 전화번호 -->
      <div>
        <label class="font-semibold block mb-1">전화번호</label>
        <input
          v-model="form.phone"
          type="text"
          class="input w-full border rounded-lg px-3 py-2"
          placeholder="010-0000-0000"
        />
      </div>

         <div>
        <label class="font-semibold block mb-1">닉네임</label>
        <input
          v-model="form.nickname"
          type="text"
          class="input w-full border rounded-lg px-3 py-2"
        />
      </div>


      <!-- 저장 버튼 -->
      <button
        class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        변경사항 저장
      </button>

      <p v-if="message" class="text-green-600 font-semibold text-center mt-2">
        {{ message }}
      </p>

    </form>

  </section>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import api from '../../services/api'
import { useRouter } from 'vue-router'

const router = useRouter()

const loading = ref(true)
const form = ref({
  name: '',
  phone: '',
  nickname: ''
})

const message = ref('')

// 기존 정보 불러오기
onMounted(async () => {
  try {
    const res = await api.get('/me')
    form.value.name = res.data.name
    form.value.phone = res.data.phone
  } catch (err) {
    console.error('내 정보 불러오기 오류:', err)
  } finally {
    loading.value = false
  }
})

// 정보 수정 요청

const phonePattern=/^010-\d{4}-\d{4}$/ 

const submitForm = async () => {
  // 전화번호가 비어있지 않은데 형식이 틀리면 막기
  if (form.value.phone && !phonePattern.test(form.value.phone)) {
    alert('전화번호는 010-0000-0000 형식으로 입력해주세요.')
    return
  }
  try {
    const res = await api.put('/me', {
      name: form.value.name,
      phone: form.value.phone,
      nickname: form.value.nickname
    })

    message.value = res.data.message

    // 1초 뒤 내정보 화면으로 이동
    setTimeout(() => {
      router.push('/mypage')
    }, 1000)

  } catch (err) {
    console.error('정보 수정 오류:', err)
    message.value = '수정에 실패했습니다.'
  }
}

function formatPhone(value) {
  if(!value) return ''
  
  // 숫자만 추출
  value = value.replace(/[^0-9]/g, '')

  // 010으로 시작하는 11자리
  if (value.length === 11 && value.startsWith("010")) {
    return value.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3")
  }

  return value
}

watch (
  () => form.value.phone,
  (newVal) => {
    form.value.phone = formatPhone(newVal)
  }
)
</script>
