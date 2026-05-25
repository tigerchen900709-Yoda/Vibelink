# VibeLink

用 QR 碼連結，用共鳴交友。掃描彼此的 Vibe，發現共同興趣，開始真實連結。

## 快速開始

### 1. 安裝依賴

```bash
cd vibelink
npm install
```

### 2. 設定環境變數

```bash
cp .env.example .env
```

編輯 `.env`，填入你的 Supabase 憑證：
```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. 設定 Supabase

1. 前往 [supabase.com](https://supabase.com) 建立新專案
2. 在 SQL Editor 執行 `supabase/migrations/001_initial_schema.sql`
3. 複製 Project URL 和 anon key 到 `.env`

### 4. 啟動 App

```bash
# 啟動 Expo
npx expo start

# iOS
npx expo start --ios

# Android  
npx expo start --android
```

## 專案結構

```
src/
├── app/          # 頁面（Expo Router）
├── components/   # UI 組件
├── store/        # Redux 狀態管理
├── services/     # API 和業務邏輯
├── hooks/        # 自定義 Hooks
├── types/        # TypeScript 型別
└── theme/        # 設計系統
```

## 功能

- ✦ QR 碼生成與掃描
- ✦ 端對端加密（NaCl/TweetNaCl）
- ✦ 興趣標籤比對
- ✦ Vibe 評分系統
- ✦ 開場話題建議
- ✦ 隱私控制設定
- ✦ 一次性 QR 碼

## 技術棧

- **前端**：React Native + Expo Router
- **狀態**：Redux Toolkit
- **後端**：Supabase（PostgreSQL + Auth + RLS）
- **加密**：TweetNaCl（E2E）
- **QR**：react-native-qrcode-svg
