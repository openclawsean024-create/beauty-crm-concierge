# 美業回訪管家 / BeautyFollow Concierge (beauty-crm)

## 目標
打造一個面向高端美業（醫美診所、頂級皮膚管理、奢華 Spa 連鎖）的客戶關懷 CRM Web App，把「每次回訪」做成精緻的儀式感。
- 核心受眾：高端美業會員（VIP 客戶）與其專屬顧問（內部使用者）。
- 核心體驗：個人化問候、療程時序牆、回訪提醒、預約保養、Before/After 效果紀錄、會員方案、訊息通知。
- 目前階段：Phase 1 MVP 已交付（會員首頁 + 預約 + 效果紀錄 + 其餘模組佔位頁）；Phase 2–4 仍在路線圖中（回訪推播、AI 療程推薦、膚況分析）。

## 避免
- **不要把 mock 資料外洩到 production**：`data/mock.ts` 內含「林心妍」示範個資，僅供前端開發，後續串接真實 API 時必須替換為後端資料來源，且不得把此檔 commit 到正式資料流。
- **不要混用多種動畫庫**：目前以 `framer-motion` 為主動畫解；除非必要，不要引入 GSAP、Lottie、Anime.js 等其他動畫方案，避免 bundle 膨脹與 API 風格不一致。
- **不要破壞既有設計語彙**：配色（米杏 + 霧金 + 深棕）、字體（Noto Serif TC / Noto Sans TC / Playfair Display）已在 `tailwind.config.ts` 與 `globals.css` 內定義；新增頁面或組件請沿用 `tailwind.config` 的色票與字體 token，不要硬寫 hex 或另開字體。
- **不要在 client component 內做 SSR 不友善操作**：本專案採 Next.js 14 App Router + React 18；任何使用 `useState` / `useEffect` / 瀏覽器 API 的元件請明確標 `"use client"`，避免 hydration 錯誤。
- **不要把 `screenshots/`、`node_modules/`、`.next/`、`.vercel/` 進版控**：已寫入 `.gitignore`，新增截圖或敏感檔時請先檢查 ignore 規則。
- **不要直接改 `pnpm-lock.yaml`**：除非升級或新增依賴；手動編輯 lockfile 會導致下一次 `pnpm install` 衝突。
- **不要混用 package manager**：本專案已用 `pnpm-workspace.yaml` 標記；請用 `pnpm` 而非 `npm` / `yarn`，避免 lockfile 漂移。
- **不要在沒有對應測試 / 驗證下重構動畫與時間序列邏輯**：療程時序牆、回訪提醒、預約流程這類與時間相關的 UI，修改時請以實際日期手動驗證跨日 / 跨月行為。

## 技術棧與指令
- **框架**：Next.js 14.2.15（App Router）+ React 18 + TypeScript 5
- **樣式**：Tailwind CSS 3.4 + PostCSS 8 + Autoprefixer（自訂色票與字體在 `tailwind.config.ts`）
- **動畫**：Framer Motion 11
- **Icons**：Lucide React
- **工具**：clsx + tailwind-merge（`lib/utils.ts` 的 `cn()`）
- **資料**：`data/mock.ts` 為前端 mock；尚未接後端 API。
- **部署**：Vercel（`.vercel/` 已存在，內含專案設定）
- **節點套件管理**：pnpm（`pnpm-workspace.yaml` 已配置）

### 主要指令
```bash
pnpm install      # 安裝依賴
pnpm dev          # 啟動開發伺服器（http://localhost:3000）
pnpm build        # 產出 production build
pnpm start        # 啟動 production server
pnpm lint         # 跑 Next.js / ESLint 檢查
```

### 目錄速覽
```
beauty-crm/
├── app/                    # Next.js App Router
│   ├── page.tsx            # 會員首頁
│   ├── booking/            # 預約保養
│   ├── effect-records/     # 效果紀錄
│   ├── plans/              # 會員方案（佔位）
│   ├── follow-up/          # 回訪提醒（佔位）
│   ├── diary/              # 美麗日誌（佔位）
│   ├── notifications/      # 訊息通知（佔位）
│   ├── profile/            # 會員中心（佔位）
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── layout/             # Sidebar, TopBar
│   └── home/               # 首頁專屬組件
├── data/mock.ts            # 林心妍 mock 個資（僅前端開發用）
├── lib/utils.ts            # cn, formatDate, greetingByHour
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
└── tsconfig.json
```

### 待觀察
- 後端 API 介面、認證機制、正式資料模型（會員 / 療程 / 預約 / 顧問）尚未定義；目前全前端 mock。
- Phase 2–4（回訪推播、AI 推薦、膚況分析）的技術選型與依賴尚未決定。
- 國際化（i18n）目前未啟用，標題與文案以 `zh-TW` 為主，未來若要支援多語言需先抽出字串。