export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  score: number;
  imageUrl: string;
  purchaseUrl: string;
}

export type Category =
  | "일상소모품"
  | "주방·식품"
  | "향기·감성"
  | "건강·뷰티"
  | "소형가전";

export const CATEGORIES: Category[] = [
  "일상소모품",
  "주방·식품",
  "향기·감성",
  "건강·뷰티",
  "소형가전",
];

export const CATEGORY_EMOJI: Record<Category, string> = {
  "일상소모품": "🧴",
  "주방·식품": "🍳",
  "향기·감성": "🕯️",
  "건강·뷰티": "💄",
  "소형가전": "🔌",
};

export const products: Product[] = [
  // ── 일상소모품 ──
  {
    id: "daily-1",
    name: "대나무 칫솔 4개 세트",
    category: "일상소모품",
    price: 6900,
    description: "지구도 지키고 잇몸도 지키는 착한 칫솔 🌿",
    score: 4.5,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "daily-2",
    name: "프리미엄 물티슈 100매 x 3팩",
    category: "일상소모품",
    price: 8900,
    description: "두껍고 촉촉해서 한 장이면 충분해요 💧",
    score: 4.3,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "daily-3",
    name: "고농축 세탁세제 리필 2L",
    category: "일상소모품",
    price: 12000,
    description: "빨래 냄새 잡는 건 이 친구가 최고 🫧",
    score: 4.6,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "daily-4",
    name: "3겹 화장지 30롤",
    category: "일상소모품",
    price: 15900,
    description: "부드러움의 끝판왕, 화장실이 행복해져요 🧻",
    score: 4.4,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "daily-5",
    name: "만능 청소 스프레이 세트",
    category: "일상소모품",
    price: 9800,
    description: "뿌리고 닦으면 끝! 청소가 쉬워져요 ✨",
    score: 4.2,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },

  // ── 주방·식품 ──
  {
    id: "kitchen-1",
    name: "수제 그래놀라 400g",
    category: "주방·식품",
    price: 11000,
    description: "아침에 우유 부으면 하루가 달라져요 🥣",
    score: 4.7,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "kitchen-2",
    name: "실리콘 조리도구 5종 세트",
    category: "주방·식품",
    price: 19900,
    description: "코팅 팬도 안심! 예쁘기까지 해요 🍳",
    score: 4.5,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "kitchen-3",
    name: "드립백 커피 30개입",
    category: "주방·식품",
    price: 15000,
    description: "사무실에서도 카페 급 커피를 ☕",
    score: 4.8,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "kitchen-4",
    name: "밀폐 유리 반찬통 4개 세트",
    category: "주방·식품",
    price: 22000,
    description: "전자레인지 OK! 냄새 배임 NO! 🍱",
    score: 4.4,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "kitchen-5",
    name: "프리미엄 참기름 300ml",
    category: "주방·식품",
    price: 8500,
    description: "한 방울이면 요리에 고소함 폭발 💛",
    score: 4.6,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },

  // ── 향기·감성 ──
  {
    id: "mood-1",
    name: "소이캔들 라벤더 200g",
    category: "향기·감성",
    price: 16000,
    description: "불 켜는 순간 방이 호텔로 변해요 🕯️",
    score: 4.7,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "mood-2",
    name: "리드 디퓨저 화이트머스크",
    category: "향기·감성",
    price: 25000,
    description: "은은하게 퍼지는 향, 집들이 선물 1등 🌸",
    score: 4.5,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "mood-3",
    name: "감성 무드등 (터치식)",
    category: "향기·감성",
    price: 18000,
    description: "톡 터치하면 분위기 전환 완료 🌙",
    score: 4.3,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "mood-4",
    name: "입욕제 세트 6개입",
    category: "향기·감성",
    price: 12000,
    description: "퐁당 넣으면 욕조가 온천이 돼요 🛁",
    score: 4.6,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "mood-5",
    name: "레터링 포스터 A4 프레임 포함",
    category: "향기·감성",
    price: 9500,
    description: "벽에 걸면 인테리어 완성! 🖼️",
    score: 4.1,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },

  // ── 건강·뷰티 ──
  {
    id: "beauty-1",
    name: "비타민C 세럼 30ml",
    category: "건강·뷰티",
    price: 19000,
    description: "칙칙한 피부에 광채를 선물해요 ✨",
    score: 4.8,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "beauty-2",
    name: "폼롤러 마사지 스틱",
    category: "건강·뷰티",
    price: 15000,
    description: "뭉친 근육 풀면 다음 날이 달라요 💪",
    score: 4.4,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "beauty-3",
    name: "마데카소사이드 수분크림",
    category: "건강·뷰티",
    price: 23000,
    description: "건조한 피부 구원자, 겨울 필수템 🧴",
    score: 4.7,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "beauty-4",
    name: "종합비타민 60일분",
    category: "건강·뷰티",
    price: 28000,
    description: "하루 한 알로 건강 관리 시작! 💊",
    score: 4.5,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "beauty-5",
    name: "실크 헤어밴드 3개 세트",
    category: "건강·뷰티",
    price: 8000,
    description: "머리 안 눌리고 세안할 때 완벽 👑",
    score: 4.2,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },

  // ── 소형가전 ──
  {
    id: "tech-1",
    name: "미니 가습기 USB형",
    category: "소형가전",
    price: 15000,
    description: "책상 위 사막을 촉촉한 오아시스로 💦",
    score: 4.3,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "tech-2",
    name: "무선 충전 패드",
    category: "소형가전",
    price: 19000,
    description: "올려놓기만 하면 충전 끝! 깔끔해요 🔋",
    score: 4.5,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "tech-3",
    name: "미니 블렌더 텀블러형",
    category: "소형가전",
    price: 29000,
    description: "갈아서 바로 들고 나가면 스무디 완성 🥤",
    score: 4.6,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "tech-4",
    name: "LED 데스크 램프 (밝기 조절)",
    category: "소형가전",
    price: 35000,
    description: "눈 보호 + 분위기까지 잡는 만능 조명 💡",
    score: 4.7,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
  {
    id: "tech-5",
    name: "휴대용 손풍기 보조배터리 겸용",
    category: "소형가전",
    price: 22000,
    description: "여름 필수! 바람도 나오고 충전도 돼요 🌀",
    score: 4.4,
    imageUrl: "/placeholder.svg",
    purchaseUrl: "#",
  },
];

export function getFilteredProducts(
  budget: number,
  category?: Category
): Product[] {
  return products
    .filter(
      (p) => p.price <= budget && (!category || p.category === category)
    )
    .sort((a, b) => b.score - a.score);
}

export function getRandomProduct(budget: number): Product {
  const eligible = products.filter((p) => p.price <= budget);
  return eligible[Math.floor(Math.random() * eligible.length)];
}

export function formatPrice(price: number): string {
  return price.toLocaleString("ko-KR") + "원";
}
