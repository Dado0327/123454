import { getRandomDummyImage } from "@/utils/dummyImages"

const typeMap = {
  "한옥": "hanok",
  "펜션": "pension",
  "글램핑": "glamping",
  "풀빌라": "poolvilla",
  "호텔": "hotel",
}

export function getImage(item) {
  const rawType = item.type || "호텔"
  const typeKey = typeMap[rawType] || "hotel"

  let url = (item.main_image_url || "").trim()

  // 1) unsplash dummy → 실제 dummy로 대체
  if (url.includes("unsplash.com") || url.includes("source.unsplash.com")) {
    return getRandomDummyImage(typeKey)
  }

  // 2) 실제 숙소 이미지: public/accommodations
  if (url.startsWith("/accommodations/")) {
    return url   // ★ 여기가 핵심: 절대로 API_BASE 붙이면 안 됨!
  }

  // 3) 외부 URL 그대로
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url
  }

  // 4) 값이 없으면 dummy
  return getRandomDummyImage(typeKey)
}
