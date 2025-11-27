export const dummyImages = {
  glamping: [
    require('@/assets/dummy/glamping1.jpg'),
    require('@/assets/dummy/glamping2.jpg'),
    require('@/assets/dummy/glamping3.jpg'),
    require('@/assets/dummy/glamping4.jpg'),
    require('@/assets/dummy/glamping5.jpg'),
    require('@/assets/dummy/glamping6.jpg')
  ],
  pension: [
    require('@/assets/dummy/pension1.jpg'),
    require('@/assets/dummy/pension2.jpg'),
    require('@/assets/dummy/pension3.jpg'),
    require('@/assets/dummy/pension4.jpg'),
    require('@/assets/dummy/pension5.jpg'),
    require('@/assets/dummy/pension6.jpg')
  ],
  poolvilla: [
    require('@/assets/dummy/poolvilla1.jpg'),
    require('@/assets/dummy/poolvilla2.jpg'),
    require('@/assets/dummy/poolvilla3.jpg'),
    require('@/assets/dummy/poolvilla4.jpg'),
    require('@/assets/dummy/poolvilla5.jpg'),
    require('@/assets/dummy/poolvilla6.jpg'),
    require('@/assets/dummy/poolvilla7.jpg')
  ],
  hanok: [
    require('@/assets/dummy/hanok1.jpg'),
    require('@/assets/dummy/hanok2.jpg'),
    require('@/assets/dummy/hanok3.jpg'),
    require('@/assets/dummy/hanok4.jpg'),
    require('@/assets/dummy/hanok5.jpg'),
    require('@/assets/dummy/hanok6.jpg')
  ],
  hotel: [
    require('@/assets/dummy/hotel1.jpg'),
    require('@/assets/dummy/hotel2.jpg'),
    require('@/assets/dummy/hotel3.jpg'),
    require('@/assets/dummy/hotel4.jpg'),
    require('@/assets/dummy/hotel5.jpg'),
    require('@/assets/dummy/hotel6.jpg')
  ],
}

export function getRandomDummyImage(type) {
  const list = dummyImages[type]
  if (!list) return null
  const random = Math.floor(Math.random() * list.length)
  return list[random]
}
