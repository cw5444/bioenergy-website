// lib/products.ts
// 제품 데이터의 단일 출처(single source of truth)
// 메인 목록과 상세 페이지가 모두 이 파일을 참조합니다.

export type ProductCategory =
  | "enzyme"
  | "biosugar"
  | "bioethanol"
  | "raresugar"
  | "oligo"
  | "platform"
  | "bioactive"
  | "etc";

export type Product = {
  id: string;
  cat: ProductCategory;
  name: string;
  src: string;      // 주요 원료
  desc: string;     // 목록 카드용 짧은 설명
  detail?: {        // 상세 페이지용 (없으면 상세 내용 준비 중으로 표시)
    summary: string;
    sections: { title: string; body: string }[];
  };
};

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  enzyme: "Enzyme Production",
  biosugar: "Biosugar",
  bioethanol: "Biofuel / Bioethanol",
  raresugar: "Rare Sugars",
  oligo: "Oligosaccharide (Prebiotics)",
  platform: "Platform Chemicals",
  bioactive: "Bioactive Compounds",
  etc: "ETC",
};

export const products: Product[] = [
  { id: "enz01", cat: "enzyme", name: "Cellulase", src: "Woody biomass, Agricultural waste, Textile waste", desc: "Industrial/Food Grade 효소 생산 라인. 다당류 분해 목적." },
  { id: "enz02", cat: "enzyme", name: "Pectinase", src: "Fruit/vegetable wastes, Onion, Cruciferous vegetable", desc: "펙틴 분해 효소 생산. 바이오슈가/정제 공정 연계 가능." },
  { id: "bio01", cat: "biosugar", name: "Mannose", src: "Onion, Cruciferous vegetable, Bamboo", desc: "효소 전환/당화 기반 단당류 라인." },
  { id: "bio02", cat: "biosugar", name: "Xylose", src: "Bamboo, Rice husk, Rice straw, Hardwoods, Softwoods", desc: "목질계/농산계 바이오매스 유래 당." },
  { id: "bio03", cat: "biosugar", name: "Glucose", src: "Onion, Bamboo, Rice husk, Rice straw, Paper, Textile waste, Woods, Agricultural waste", desc: "C6 당, 바이오에탄올/플랫폼 케미컬 전구체." },
  { id: "bio04", cat: "biosugar", name: "Fructose", src: "Onion, Mandarin, Cruciferous vegetable wastes", desc: "과당류, 식품/원료용 검토 가능." },
  { id: "bio05", cat: "biosugar", name: "Biosugar (혼합 당)", src: "Mannose, Xylose, Glucose, Fructose 조합", desc: "원료 소스에 따라 당 조성이 달라지는 당화 산물." },
  { id: "bioeth01", cat: "bioethanol", name: "Bioethanol", src: "Onion, Bamboo, Rice husk, Rice straw, Papers, Textile waste, Woods, Agricultural waste", desc: "다당류 당화 후 발효 기반 바이오연료 라인." },
  { id: "rare01", cat: "raresugar", name: "Allulose / Psicose", src: "Rice straw, Rice husk, Cruciferous vegetable wastes", desc: "희귀당 라인. 저칼로리 당 대체 검토." },
  { id: "rare02", cat: "raresugar", name: "Tagatose", src: "Agar", desc: "희귀당, Agar 유래 연계 검토." },
  { id: "rare03", cat: "raresugar", name: "Xylulose", src: "Bamboo", desc: "희귀당, 대나무계 원료 연계." },
  {
    id: "oligo01",
    cat: "oligo",
    name: "Manno-oligosaccharide (MOS)",
    src: "Locust bean Gum, Guar Gum, Konjac",
    desc: "프리바이오틱스/올리고당 계열 제품.",
    detail: {
      summary:
        "MOS는 만난(mannan) 계열 다당류를 효소로 분해해 얻는 저분자 만노올리고당입니다. 장내 유익균의 먹이가 되는 프리바이오틱스 소재로, 면역 관련 기능성 소재로도 검토되고 있습니다.",
      sections: [
        {
          title: "원료",
          body: "로커스트빈 검(Locust bean gum): 콩과 식물 씨앗에서 얻는 만난 다당류입니다.\n구아 검(Guar gum): 구아콩에서 얻으며 만난 함량이 높습니다.\n곤약(Konjac): 곤약감자의 글루코만난을 원료로 활용할 수 있습니다.",
        },
        {
          title: "생산 공정",
          body: "1. 전처리: 원료에서 만난 다당류를 추출하고 불순물을 제거합니다.\n2. 효소 가수분해: 만나네이스(mannanase)로 만난을 올리고당으로 분해합니다.\n3. 정제·농축: 목적 크기의 MOS를 분리하고 농축합니다.\n4. 건조·제품화: 분말 또는 액상으로 가공합니다.",
        },
        {
          title: "주요 특징",
          body: "장내 유익균 증식에 도움을 줄 수 있습니다.\n수용성 식이섬유로서 가공 조건에서 비교적 안정적입니다.\n소화 효소에 잘 분해되지 않아 열량 기여가 낮은 편입니다.",
        },
        {
          title: "활용 분야",
          body: "기능성 식품 및 건강기능 보조 소재\n유산균 음료, 발효식품 첨가제\n사료 첨가제\n화장품 원료 연구",
        },
      ],
    },
  },

  {
    id: "oligo02",
    cat: "oligo",
    name: "Xylo-oligosaccharide (XOS)",
    src: "Bamboo, Rice husk",
    desc: "목질계/농산계 유래 자일로올리고당 라인.",
    detail: {
      summary:
        "XOS는 식물 세포벽의 헤미셀룰로오스(자일란)를 분해해 얻는 2~7개 자일로스 단위의 저분자 올리고당입니다. 장내 유익균의 먹이가 되는 프리바이오틱스 소재로 알려져 있습니다.",
      sections: [
        {
          title: "원료",
          body: "왕겨(벼 껍질): 자일란 함량이 높고 수확 후 대량 발생하는 부산물입니다.\n대나무: 섬유질 함량이 높고 생장이 빠른 재생 가능 자원입니다.\n농업·임업 부산물을 활용해 폐기물을 줄이고 자원 순환에 기여합니다.",
        },
        {
          title: "생산 공정",
          body: "1. 전처리: 리그닌과 불순물을 제거해 자일란을 분리합니다.\n2. 효소 가수분해: 자일라네이스(xylanase)로 자일란을 올리고당으로 분해합니다.\n3. 정제·농축: 단당류를 제거하고 목적 크기의 XOS를 농축합니다.\n4. 건조·제품화: 분말 또는 액상으로 가공합니다.",
        },
        {
          title: "주요 특징",
          body: "장내 유익균(비피더스균 등) 증식 촉진에 도움을 줄 수 있습니다.\n설탕 대비 열량이 낮아 기능성 식품 소재로 활용도가 높습니다.\n열 안정성이 있어 일반 가공 조건에서도 쉽게 분해되지 않습니다.\n소화 효소에 잘 분해되지 않아 혈당 상승이 완만한 편입니다.",
        },
        {
          title: "활용 분야",
          body: "기능성 식품 및 건강식품 원료\n유산균 음료, 요구르트 등 발효식품 첨가제\n사료 첨가제\n화장품 원료(보습·피부 상태 개선 목적 연구 중)",
        },
      ],
    },
  },
  {
    id: "oligo03",
    cat: "oligo",
    name: "Chito-oligosaccharide (COS)",
    src: "Chitin/Chitosan 계열 원료",
    desc: "올리고당/기능성 소재 검토용.",
    detail: {
      summary:
        "COS는 키틴·키토산을 효소 또는 가수분해로 분해해 얻는 저분자 키토올리고당입니다. 수용성이 높아 식품과 화장품 등 기능성 소재로 검토되고 있습니다.",
      sections: [
        {
          title: "원료",
          body: "갑각류(새우, 게 등) 껍질 유래 키틴: 가공 부산물을 활용할 수 있습니다.\n키토산: 키틴을 탈아세틸화해 얻는 원료로 수용성 가공에 유리합니다.\n해양 부산물을 활용해 폐기물을 줄이고 자원 가치를 높입니다.",
        },
        {
          title: "생산 공정",
          body: "1. 전처리: 원료에서 단백질·무기물을 제거해 키틴·키토산을 분리합니다.\n2. 효소 가수분해: 키토사네이스(chitosanase) 등으로 분해해 올리고당을 얻습니다.\n3. 정제·농축: 목적 크기의 COS를 분리하고 농축합니다.\n4. 건조·제품화: 분말 또는 액상으로 가공합니다.",
        },
        {
          title: "주요 특징",
          body: "수용성이 높아 다양한 제형에 적용하기 쉽습니다.\n양이온성 특성으로 기능성 소재 연구가 활발합니다.\n보습·항균 등 피부 관련 기능에 대한 연구가 진행되고 있습니다.",
        },
        {
          title: "활용 분야",
          body: "기능성 식품 및 건강기능 보조 소재\n화장품 원료(보습·피부 컨디셔닝 목적)\n식품 보존 및 기능성 첨가제 연구\n의약 및 바이오 소재 연구",
        },
      ],
    },
  },
  { id: "plat01", cat: "platform", name: "Lactic acid", src: "Textile waste, Onion, Bamboo, Rice husk, Rice straw, Paper, Agricultural waste", desc: "플랫폼 케미컬, 생분해/발효 연계 원료." },
  { id: "plat02", cat: "platform", name: "Polyol – Sorbitol", src: "Onion", desc: "당 알코올 계열, Onion 연계 가능." },
  { id: "plat03", cat: "platform", name: "Polyol – Xylitol", src: "Bamboo", desc: "당 알코올 계열, Bamboo 연계 가능." },
  { id: "plat04", cat: "platform", name: "HMF", src: "Cellulose/Hemicellulose 유래 당, Bamboo, Rice husk, Rice straw 등", desc: "화학 전환 중간체, 플랫폼 화합물." },
  { id: "bioact01", cat: "bioactive", name: "Quercetin", src: "Onion, Cruciferous vegetable", desc: "플라보노이드계 바이오액티브." },
  { id: "bioact02", cat: "bioactive", name: "Concanavalin A (ConA)", src: "종자/콩과 유래 단백질 계열 검토", desc: "렉틴 계열 바이오액티브." },
  { id: "bioact03", cat: "bioactive", name: "Hesperidin", src: "Mandarin, Citrus 계열", desc: "플라바논 배당체 계열." },
  { id: "etc01", cat: "etc", name: "Bio-Pack", src: "제품 패키징/패키지 제안 라인", desc: "바이오 제품 연계 포장/패키지 구성 검토." },
];

export const categories: { key: "all" | ProductCategory; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "enzyme", label: "Enzyme Production" },
  { key: "biosugar", label: "Biosugar" },
  { key: "bioethanol", label: "Biofuel / Bioethanol" },
  { key: "raresugar", label: "Rare Sugars" },
  { key: "oligo", label: "Oligosaccharide (Prebiotics)" },
  { key: "platform", label: "Platform Chemicals" },
  { key: "bioactive", label: "Bioactive Compounds" },
  { key: "etc", label: "ETC" },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
