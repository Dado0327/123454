<template>
<div class="min-h-screen bg-white text-gray-900">
<Header />
<main>
<router-view />
</main>
<Footer />
</div>
</template>


<script setup>
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'
</script>