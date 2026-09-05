# 美業回訪管家 (BeautyFollow Concierge)

> 高端美業客戶關懷 CRM — 每次回訪都像被專屬照顧

為高端美業（醫美診所、頂級皮膚管理、奢華 Spa 連鎖）量身打造的客戶關懷 CRM 系統。
透過完整的會員資料、療程時序、回訪提醒與一對一顧問服務，把每一次接觸都變成精緻的儀式感。

## ✨ 功能特色

### Phase 1（已實作）
- **① 會員首頁**：個人化問候、下次預約、會員方案進度、效果時序牆、下次推薦、專屬顧問
- **② 預約保養**：月曆視圖、預約紀錄、4 步驟新增預約流程（療程→顧問→時段→確認）
- **③ 效果紀錄**：Before/After 對比、膚況指標雷達圖、顧問註記、進步總覽
- **⑤–⑧ 模組**：會員方案、回訪提醒、美麗日誌、訊息通知、會員中心（已建立路由與佔位頁）

## 🎨 設計

- **配色**：米杏色 + 霧金 + 深棕
- **字體**：Noto Serif TC（標題）+ Noto Sans TC（內文）+ Playfair Display（數字）
- **響應式**：≥1280px 平板版 ／ <768px 手機版

## 🚀 啟動

```bash
pnpm install
pnpm dev
```

打開 [http://localhost:3000](http://localhost:3000)

## 🏗️ 技術棧

- Next.js 14（App Router）
- React 18 + TypeScript
- Tailwind CSS 3 + Framer Motion
- Lucide React（icon）

## 📦 部署

### Vercel（一鍵部署）
```bash
vercel
```

### Build
```bash
pnpm build
pnpm start
```

## 🗂️ 專案結構

```
beauty-crm/
├── app/                # Next.js App Router
│   ├── page.tsx        # 會員首頁
│   ├── booking/        # 預約保養
│   ├── effect-records/ # 效果紀錄
│   ├── plans/          # 會員方案
│   ├── follow-up/      # 回訪提醒
│   ├── diary/          # 美麗日誌
│   ├── notifications/  # 訊息通知
│   ├── profile/        # 會員中心
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── layout/         # Sidebar, TopBar
│   └── home/           # 首頁專屬組件
├── data/
│   └── mock.ts         # 林心妍 mock 資料
├── lib/
│   └── utils.ts        # cn, formatDate, greetingByHour
├── tailwind.config.ts
└── next.config.js
```

## 📅 開發階段

- ✅ Phase 1：會員首頁 + 預約 + 效果紀錄
- ⏳ Phase 2：回訪提醒 + 訊息推播 + 顧問後台
- ⏳ Phase 3：美麗日誌 + 效果追蹤圖表
- ⏳ Phase 4：AI 療程推薦 + 膚況分析

<!-- Last validated: 2026-09-06 by OpenClaw Overnight Dev -->
