<script setup>
import { onMounted, ref, watch } from 'vue'

// ✅ defineProps를 사용할 때 props를 꼭 선언해줍니다
const props = defineProps({
  lat: {
    type: Number,
    default: 35.8428, // 경주 중심 좌표
  },
  lng: {
    type: Number,
    default: 129.2117,
  },
})

const mapEl = ref(null)
let map = null
let marker = null

function ensureKakao() {
  return new Promise((resolve) => {
    if (window.kakao && window.kakao.maps) return resolve(window.kakao)
    const i = setInterval(() => {
      if (window.kakao && window.kakao.maps) {
        clearInterval(i)
        resolve(window.kakao)
      }
    }, 50)
  })
}

async function render() {
  const kakao = await ensureKakao()
  const center = new kakao.maps.LatLng(props.lat, props.lng)

  map = new kakao.maps.Map(mapEl.value, {
    center,
    level: 5,
  })

  marker = new kakao.maps.Marker({
    position: center,
  })
  marker.setMap(map)
}

onMounted(render)
watch(() => [props.lat, props.lng], render)
</script>

<template>
  <div ref="mapEl" class="w-full h-64 rounded-2xl border border-gray-100"></div>
</template>
