# Frontend Project Template

Opinionated frontend project template with TypeScript, React, Vite (Rolldown), Tailwind CSS, ESLint, Prettier, Husky, Commitlint, Vitest, Cypress, and sane defaults.

一套有明確技術取向的前端專案模板，預先整合 TypeScript、React、Vite（Rolldown）、Tailwind CSS、ESLint、Prettier、Husky、Commitlint、Vitest、Cypress 等工具，並提供經過實務驗證的預設設定。

> 提醒：`node_modules` 已透過 `.gitignore` 排除，不會被提交到 Git。

## 技術棧 (Stack)

- **主架構**：React 19、React DOM、React Router DOM
- **語言**：TypeScript
- **建構工具**：Vite（使用 `rolldown-vite@7`）
- **樣式 / UI**：Tailwind CSS 4、`tailwindcss-animated`、`tw-animate-css`
- **狀態管理**：Zustand
- **表單 / 資料驗證**：Zod
- **國際化 (i18n)**：i18next、react-i18next、i18next-browser-languagedetector
- **品質工具**：ESLint、Prettier、TypeScript ESLint、lint-staged、Husky、Commitlint
- **測試**：Vitest、Testing Library、Cypress
- **其他工具**：class-variance-authority、clsx、web-vitals

## 如何從這個模板建立新專案

1. **建立新專案資料夾並複製模板內容**

   ```bash
   git clone YOUR_TEMPLATE_REPO_URL NEW_PROJECT_NAME
   cd NEW_PROJECT_NAME
   rm -rf .git
   git init
   git remote add origin YOUR_NEW_REPO_URL
   ```

2. **更新專案資訊**
   - 修改 `package.json` 的：
     - `name`
     - `version`
     - 其他專案相關欄位（如果需要）
   - 更新此 `README.md` 中的專案名稱與描述，改成新專案實際內容。

3. **安裝依賴**

   ```bash
   bun install
   # 或
   npm install
   # 或
   pnpm install
   ```

   > 建議：盡量不要將 `node_modules` 提交到版本控制；本模板已透過 `.gitignore` 排除。

4. **啟動開發伺服器**

   ```bash
   bun dev
   # 或
   npm run dev
   # 或
   pnpm dev
   ```

5. **建立初始 commit**

   ```bash
   git add .
   git commit -m "chore: bootstrap project from frontend-project-template"
   git push -u origin main
   ```

## 常用指令 (Scripts)

以下指令可透過 `bun run` / `npm run` / `pnpm` 執行：

- `dev`：啟動 Vite 開發伺服器
- `build`：編譯 TypeScript 並打包專案
- `build:analyze`：在 `build` 基礎上啟用 bundle 分析
- `preview`：預覽正式打包後的專案
- `lint`：以 ESLint 檢查所有檔案
- `lint:fix`：以 ESLint 自動修復可修復問題
- `format`：以 Prettier 格式化整個專案
- `typecheck`：執行 TypeScript 型別檢查（不輸出檔案）
- `prepare`：安裝 Husky Git hooks（通常由套件管理工具在安裝時自動執行）

## 專案慣例 (Conventions)

- **程式碼風格**：
  - 由 ESLint + Prettier + TypeScript ESLint 一起管理
  - 已整合 `eslint-config-prettier` 避免規則衝突
- **Git Hooks / 提交流程**：
  - Husky 在 commit 前執行 lint / format / 測試（依實際設定而定）
  - Commitlint 檢查 commit 訊息，遵循 Conventional Commits 規範
  - `commitlint.custom-formatter.js` 用於美化 Commitlint 輸出
- **Imports / 模組解析**：
  - 使用 `eslint-import-resolver-typescript` 處理 TS 路徑與別名
- **Tailwind & Prettier**：
  - 內建 `prettier-plugin-tailwindcss`，會自動排序 Tailwind class

## 範例開發流程

1. 建立新分支：`feat/auth-page`
2. 開發功能，同步撰寫測試
3. 開發過程中：
   - 使用 `dev` 指令啟動開發伺服器
   - 使用 `lint`、`format`、`typecheck` 確保品質
4. 開發完成後：
   - `bun run build` 或 `npm run build` 確認專案可以順利打包
   - 提交符合規範的 commit 訊息

## 注意事項

- 請勿手動提交 `node_modules`、打包產物等暫存檔案；請依 `.gitignore` 規則為主。
- 多數設定（ESLint、Prettier、Tailwind、Vite、TypeScript）皆可按專案需求微調，建議在更動後更新本 README 的說明，方便未來專案重複利用此模板。
