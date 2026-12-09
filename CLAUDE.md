# LibRoom — AI 程式助理說明

圖書館討論室預約網站，「人機界面設計」課程的練習專案。使用者多半是沒有程式基礎的學生，請用簡單的中文說明你做了什麼。

## 技術
- Vite + React + TypeScript，無後端；資料在 `src/data/rooms.ts`，預約存在 localStorage（`src/lib/store.ts`）
- 路由是自己寫的 hash 路由（`src/lib/router.ts`），不使用 react-router

## 指令
- `npm install`：安裝套件
- `npm run dev`：啟動開發伺服器（http://localhost:5173）
- `npm run build`：型別檢查並建置

## 規則
- 不要新增套件；需要的話先詢問
- 修改畫面後執行 `npm run build`，通過才回報完成
- 相對路徑 import 要寫 `.ts` / `.tsx` 副檔名
