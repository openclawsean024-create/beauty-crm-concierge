// 林心妍完整 mock 資料集
export type Member = {
  id: string;
  name: string;
  tier: string;
  avatar: string;
  joinedAt: string;
  store: string;
  consultantId: string;
};

export type Appointment = {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  weekday: string; // 一二三...
  treatmentId: string;
  room: string;
  store: string;
  consultantId: string;
  status: "upcoming" | "completed" | "cancelled";
};

export type Treatment = {
  id: string;
  name: string;
  category: string;
  duration: number; // 分鐘
  price: number;
  image: string;
  description: string;
};

export type Plan = {
  id: string;
  name: string;
  totalSessions: number;
  usedSessions: number;
  startDate: string;
  endDate: string;
  remainingValue: number; // 剩餘價值
  treatments: string[]; // 涵蓋療程 ids
};

export type EffectRecord = {
  id: string;
  date: string;
  type: "before" | "after";
  sessionLabel: string; // 療程前 / 第一次療程後...
  image: string;
  notes?: string;
  metrics?: {
    hydration: number; // 保水度
    pores: number; // 毛孔
    evenness: number; // 膚色均勻
    smoothness: number; // 光滑度
  };
  isLatest?: boolean;
};

export type Consultant = {
  id: string;
  name: string;
  title: string;
  avatar: string;
  yearsExp: number;
  specialties: string[];
  rating: number;
  lastMessage: string;
  lastMessageAt: string;
};

export const member: Member = {
  id: "M-2401",
  name: "林心妍",
  tier: "VIP 璀璨會員",
  avatar:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  joinedAt: "2023-09-15",
  store: "大安旗艦店",
  consultantId: "C-01",
};

export const consultants: Consultant[] = [
  {
    id: "C-01",
    name: "李麗金",
    title: "資深美容顧問",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    yearsExp: 8,
    specialties: ["敏感肌護理", "熟齡肌抗老", "美白保濕"],
    rating: 4.9,
    lastMessage:
      "心妍，下週的療程我已為您預留最喜歡的靠窗房間 ☺️ 期待與您相見",
    lastMessageAt: "2024-06-18 14:32",
  },
  {
    id: "C-02",
    name: "陳映璇",
    title: "美容顧問",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    yearsExp: 5,
    specialties: ["痘痘調理", "油水平衡"],
    rating: 4.8,
    lastMessage: "上次療程後的居家保養建議已寄到您的信箱囉！",
    lastMessageAt: "2024-06-15 09:12",
  },
];

export const treatments: Treatment[] = [
  {
    id: "T-01",
    name: "水光保濕護理",
    category: "深層保濕",
    duration: 75,
    price: 3800,
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    description:
      "玻尿酸深層導入，搭配冷熱導入儀，為乾渴肌膚注入72小時長效保濕。",
  },
  {
    id: "T-02",
    name: "煥亮緊緻護理",
    category: "美白抗老",
    duration: 90,
    price: 5800,
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
    description:
      "30 後肌膚彈性光采、提亮整體細緻度，胜肽與維他命 C 雙效亮白。",
  },
  {
    id: "T-03",
    name: "玫瑰舒緩 SPA",
    category: "敏感修護",
    duration: 60,
    price: 3200,
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80",
    description: "玫瑰精油與冰河泥，舒緩泛紅不適，重建健康皮脂屏障。",
  },
  {
    id: "T-04",
    name: "V 臉拉提課程",
    category: "輪廓雕塑",
    duration: 120,
    price: 8800,
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
    description: "RF 射頻 + 手工拉提雙效，下顎輪廓明顯緊緻立現。",
  },
];

export const plans: Plan[] = [
  {
    id: "P-01",
    name: "水潤亮采計畫",
    totalSessions: 6,
    usedSessions: 3,
    startDate: "2024-03-01",
    endDate: "2024-08-31",
    remainingValue: 11400,
    treatments: ["T-01", "T-02"],
  },
];

export const appointments: Appointment[] = [
  {
    id: "A-01",
    date: "2024-06-21",
    time: "14:00",
    weekday: "五",
    treatmentId: "T-01",
    room: "1 號室",
    store: "大安旗艦店",
    consultantId: "C-01",
    status: "upcoming",
  },
  {
    id: "A-02",
    date: "2024-06-28",
    time: "14:00",
    weekday: "五",
    treatmentId: "T-02",
    room: "3 號室",
    store: "大安旗艦店",
    consultantId: "C-01",
    status: "upcoming",
  },
  {
    id: "A-03",
    date: "2024-05-10",
    time: "14:00",
    weekday: "五",
    treatmentId: "T-01",
    room: "1 號室",
    store: "大安旗艦店",
    consultantId: "C-01",
    status: "completed",
  },
  {
    id: "A-04",
    date: "2024-04-12",
    time: "14:30",
    weekday: "五",
    treatmentId: "T-01",
    room: "1 號室",
    store: "大安旗艦店",
    consultantId: "C-01",
    status: "completed",
  },
  {
    id: "A-05",
    date: "2024-03-15",
    time: "14:30",
    weekday: "五",
    treatmentId: "T-01",
    room: "1 號室",
    store: "大安旗艦店",
    consultantId: "C-01",
    status: "completed",
  },
  {
    id: "A-06",
    date: "2024-07-12",
    time: "15:00",
    weekday: "五",
    treatmentId: "T-01",
    room: "1 號室",
    store: "大安旗艦店",
    consultantId: "C-01",
    status: "upcoming",
  },
  {
    id: "A-07",
    date: "2024-07-26",
    time: "15:00",
    weekday: "五",
    treatmentId: "T-02",
    room: "3 號室",
    store: "大安旗艦店",
    consultantId: "C-01",
    status: "upcoming",
  },
];

export const effectRecords: EffectRecord[] = [
  {
    id: "E-01",
    date: "2024-03-05",
    type: "before",
    sessionLabel: "療程前",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&q=80",
    notes: "初次諮詢記錄：膚色略暗沉，T 字部位較油。",
    metrics: { hydration: 42, pores: 58, evenness: 48, smoothness: 51 },
  },
  {
    id: "E-02",
    date: "2024-03-15",
    type: "after",
    sessionLabel: "第一次療程後",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80",
    notes: "保水度提升，膚觸較滑順。",
    metrics: { hydration: 64, pores: 55, evenness: 58, smoothness: 65 },
  },
  {
    id: "E-03",
    date: "2024-04-12",
    type: "after",
    sessionLabel: "第二次療程後",
    image:
      "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&q=80",
    notes: "毛孔開始細緻，膚色明顯提亮。",
    metrics: { hydration: 72, pores: 48, evenness: 68, smoothness: 73 },
  },
  {
    id: "E-04",
    date: "2024-05-10",
    type: "after",
    sessionLabel: "第三次療程後",
    image:
      "https://images.unsplash.com/photo-1502323777036-f29e3972d82f?w=400&q=80",
    notes: "整體光澤度大幅提升，上妝更服貼。",
    metrics: { hydration: 81, pores: 42, evenness: 76, smoothness: 82 },
    isLatest: true,
  },
];

export function getTreatment(id: string): Treatment | undefined {
  return treatments.find((t) => t.id === id);
}

export function getConsultant(id: string): Consultant | undefined {
  return consultants.find((c) => c.id === id);
}

export function getPlan(id: string): Plan | undefined {
  return plans.find((p) => p.id === id);
}
