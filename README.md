# UrMart 退貨優化 V1

UrMart 後台退貨流程原型（Demo），以 React + Tailwind CSS 建置，可獨立以 HTML 檔案執行。

## 功能特色

- 退貨管理列表（篩選、檢視、作廢、回壓發票 UI）
- 從訂單頁面另開新分頁建立退貨
- 三步驟退貨精靈：基本資料 → 選擇商品 → 退貨單預覽
- 退貨單號由後端邏輯自動產生（Demo 使用假資料）
- 退貨單檢視頁

## 快速開始（原型 Demo）

1. 下載或 clone 本專案
2. 雙擊開啟 `index.html`（需與同目錄的 `app.js` 放在一起）
3. 首次載入需網路連線（Tailwind CDN）

## 開發與打包

```bash
npm install
npm run dev          # 開發模式
npm run build:standalone   # 產生 index.html + app.js
```

## 專案結構

```
├── index.html          # 原型入口
├── app.js              # 打包後的獨立執行檔
├── src/                # React 原始碼
├── scripts/            # 打包腳本
└── package.json
```

## 技術棧

- React 18
- Vite 6
- Tailwind CSS 3
- lucide-react

## 授權

MIT License
