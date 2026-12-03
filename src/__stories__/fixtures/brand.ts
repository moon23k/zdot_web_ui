import type { BrandPage, Design } from "../../index";

export const brandDesign: Design = {
  font: { display: "Nanum Myeongjo", load: [{ family: "Nanum Myeongjo", weights: [400, 700] }] },
  shape: { radius_sm: 3, radius_md: 6, radius_lg: 6, button_shape: "pill" },
  color: {
    primary: "#3a1d10",
    on_primary: "#eed6be",
    primary_hover: "#2a140b",
    primary_tint: "#e6c9ad",
    primary_border: "#d9bb9e",
    surface: "#eed6be",
    surface_alt: "#e6c9ad",
    text: "#3a1d10",
    text_muted: "#6f5446",
  },
};

const LOGO = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 513"><text x="360" y="300" text-anchor="middle" font-family="Georgia, serif" font-size="230" font-weight="700" fill="#3a1d10">Loma</text><text x="360" y="390" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="40" letter-spacing="14" fill="#3a1d10">CAFE &amp; BAKERY</text></svg>',
)}`;

export type BrandPhotos = Record<"logo" | "latte" | "bread" | "drip" | "pancake" | "bag" | "carry" | "box" | "c1" | "c2" | "c3" | "c4", string>;

export const storyPhotos: BrandPhotos = {
  logo: LOGO,
  latte: "https://picsum.photos/seed/zdot-latte/800/1000",
  bread: "https://picsum.photos/seed/zdot-bread/800/1000",
  drip: "https://picsum.photos/seed/zdot-drip/800/1000",
  pancake: "https://picsum.photos/seed/zdot-pancake/800/1000",
  bag: "https://picsum.photos/seed/zdot-bag/1000/1200",
  carry: "https://picsum.photos/seed/zdot-carry/1000/1200",
  box: "https://picsum.photos/seed/zdot-box/1000/1200",
  c1: "https://picsum.photos/seed/zdot-c1/200/200",
  c2: "https://picsum.photos/seed/zdot-c2/200/200",
  c3: "https://picsum.photos/seed/zdot-c3/200/200",
  c4: "https://picsum.photos/seed/zdot-c4/200/200",
};

export function brandPage(photos: BrandPhotos = storyPhotos): BrandPage {
  return {
    enabled: true,
    name: "Loma",
    tagline: "매일 아침 굽는 빵,\n천천히 내린 커피",
    logo_url: photos.logo,
    design: brandDesign,
    meta: { industry: "Cafe · Bakery", area: "성수동" },
    intro: "성수동 골목 2층, 열 평 남짓한 가게에서 시작했어요. 버터는 줄이고 발효는 길게, 하루 두 번 구워 냅니다.",
    signature: [
      { id: "prd_1", name: "로마 라테", price: 5500, sale_price: null, image_url: photos.latte, url: "/products/prd_1" },
      { id: "prd_2", name: "오늘의 빵", price: 3800, sale_price: null, image_url: photos.bread, url: "/products/prd_2" },
      { id: "prd_3", name: "핸드드립", price: 6000, sale_price: null, image_url: photos.drip, url: "/products/prd_3" },
      { id: "prd_4", name: "베리 팬케이크", price: 13000, sale_price: null, image_url: photos.pancake, url: "/products/prd_4" },
    ],
    scenes: [
      { scene: "paper_bag", label: "종이봉투", url: photos.bag },
      { scene: "cup_carrier", label: "컵 캐리어", url: photos.carry },
      { scene: "pastry_box", label: "빵 상자", url: photos.box },
    ],
    visit: { address: "서울 성동구 연무장길 12, 2층", hours: "08:00 – 20:00", closed: "매주 월요일", open_now: true },
    links: { phone: "02-123-4567", kakao: null, naver_booking: null, instagram: "loma.cafe" },
    neighbors: null,
    courses: [
      { day: "월", name: "바치리 베이커리", image_url: photos.c1, url: "https://batchly.example.com" },
      { day: "화", name: "문라이트 스위츠", image_url: photos.c2, url: null },
      { day: "수", name: "미엘로라", image_url: photos.c3, url: null },
      { day: "목", name: "욜크 베이커리", image_url: photos.c4, url: null },
    ],
    share: { url: "https://loma.zdot.kr/brand", qr_url: "https://api.zdot.kr/v1/customer/site/brand/qr.png" },
  };
}

export const bareBrand: BrandPage = {
  enabled: false,
  name: "온기상점",
  tagline: null,
  logo_url: null,
  design: null,
  meta: { industry: null, area: null },
  intro: null,
  signature: [],
  scenes: [],
  visit: null,
  links: { phone: null, kakao: null, naver_booking: null, instagram: null },
  neighbors: null,
  courses: null,
  share: { url: "https://ongi.zdot.kr/brand", qr_url: "https://api.zdot.kr/v1/customer/site/brand/qr.png" },
};
