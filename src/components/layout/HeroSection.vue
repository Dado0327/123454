<template>
  <section
    class="relative w-full h-[360px] rounded-3xl overflow-hidden shadow-soft mb-12"
  >
    <!-- 배경 이미지 -->
    <img
      src="https://images.unsplash.com/photo-1585659600690-bbd0c26e4c7b?auto=format&fit=crop&w=1600&q=80"
      alt="경주 풍경"
      class="absolute inset-0 w-full h-full object-cover"
    />

    <!-- 그라데이션 오버레이 -->
    <div class="absolute inset-0 bg-black/40"></div>

    <!-- 텍스트 레이어 -->
    <div
      class="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6"
    >
      <h1 class="text-4xl sm:text-5xl font-extrabold drop-shadow-lg">
        경주 여행을 더 특별하게
      </h1>
      <p class="mt-3 text-lg sm:text-xl opacity-90">
        한옥·펜션·게스트하우스 — 당신의 취향에 맞는 숙소를 찾아보세요.
      </p>
    </div>
  </section>
</template>

<style scoped>
.shadow-soft {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
}
</style>
