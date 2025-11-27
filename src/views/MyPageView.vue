<script setup>
import { onMounted, ref } from 'vue'
import api from '../services/api'


const me = ref(null)
const reservations = ref([])
const wishlist = ref([])


onMounted(async () => {
    const { data } = await api.get('/mypage')
    me.value = data.user
    reservations.value = data.reservations || []
    wishlist.value = data.wishlist || []
})
</script>


<template>
    <section class="container mt-8 space-y-6" v-if="me">
        <div class="card p-4">
            <h2 class="text-xl font-semibold">{{ me.name }} 님</h2>
            <p class="text-gray-500">등급: {{ me.grade || '일반' }}</p>
        </div>


    <div class="space-y-3">
        <h3 class="font-semibold">예약 내역</h3>
    <div class="grid gap-3">
        <div v-for="r in reservations" :key="r.id" class="card p-4 flex justify-between items-center">
            <div>
                <p class="font-medium">{{ r.roomName }}</p>
                <p class="text-sm text-gray-500">{{ r.date }} · 상태: {{ r.status }}</p>
            </div>
            <router-link :to="`/rooms/${r.roomId}`" class="btn-outline">보기</router-link>
        </div>
    </div>
</div>
</section>
</template>