import path from 'node:path';
import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react-swc';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';
import viteCompression from 'vite-plugin-compression';
import svgr from 'vite-plugin-svgr';

// ES Module 環境下取得 __dirname
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const manualChunks = {
  // React 核心
  'react-vendor': ['react', 'react-dom', 'react-router-dom'],

  // 狀態管理
  'state-vendor': ['zustand'],

  // 國際化
  'i18n-vendor': [
    'i18next',
    'react-i18next',
    'i18next-browser-languagedetector',
  ],

  // UI 工具
  'ui-vendor': ['clsx', 'tailwind-merge', 'class-variance-authority'],

  // 其他工具
  'utils-vendor': ['zod', 'web-vitals'],
} satisfies Record<string, string[]>;

// https://vite.dev/config/
export default defineConfig({
  /* ===========================
   * Plugins（功能擴充）
   * =========================== */
  plugins: [
    // React + SWC 編譯器
    // SWC 比 Babel 快 20 倍，開發體驗更流暢
    react(),

    // Tailwind CSS v4 官方 Vite 插件
    // 支援 Lightning CSS、直接處理 @import
    tailwindcss(),

    // SVG 轉 React Component
    // 可直接 import Icon from './icon.svg?react'
    svgr(),

    // TypeScript + ESLint 即時檢查
    // 在 dev server 顯示型別錯誤和 lint 警告
    checker({
      typescript: true,
      eslint: {
        lintCommand: 'eslint "./src/**/*.{ts,tsx}"',
        useFlatConfig: true,
      },
      overlay: {
        initialIsOpen: false,
        position: 'br',
      },
    }),

    // Gzip / Brotli 壓縮
    // 生產環境自動產生壓縮檔案
    viteCompression({
      verbose: true,
      disable: false,
      threshold: 10240, // 大於 10KB 才壓縮
      algorithm: 'gzip',
      ext: '.gz',
    }),

    // Bundle 分析工具
    // 視覺化顯示打包後的檔案大小分布
    visualizer({
      open: false,
      gzipSize: true,
      brotliSize: true,
      filename: 'dist/stats.html',
    }),
  ],

  /* ===========================
   * 路徑解析（Path Alias）
   * =========================== */
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  /* ===========================
   * 開發伺服器設定
   * =========================== */
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    open: false,
    cors: true,
  },

  /* ===========================
   * 建置優化設定
   * =========================== */
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    target: 'es2022',
    chunkSizeWarningLimit: 1000,

    // Rollup 選項
    rollupOptions: {
      output: {
        manualChunks(id) {
          // React 核心
          if (
            id.includes('node_modules/react') ||
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/react-router-dom')
          ) {
            return 'react-vendor';
          }

          // 狀態管理
          if (id.includes('node_modules/zustand')) {
            return 'state-vendor';
          }

          // 國際化
          if (
            id.includes('node_modules/i18next') ||
            id.includes('node_modules/react-i18next') ||
            id.includes('node_modules/i18next-browser-languagedetector')
          ) {
            return 'i18n-vendor';
          }

          // UI 工具
          if (
            id.includes('node_modules/clsx') ||
            id.includes('node_modules/tailwind-merge') ||
            id.includes('node_modules/class-variance-authority')
          ) {
            return 'ui-vendor';
          }

          // 其他工具
          if (
            id.includes('node_modules/zod') ||
            id.includes('node_modules/web-vitals')
          ) {
            return 'utils-vendor';
          }

          // 其餘所有 node_modules 都放在 vendor
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },

        // 自訂檔名格式
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },

    cssCodeSplit: true,
    cssMinify: true,
    reportCompressedSize: true,
  },

  /* ===========================
   * 預覽伺服器設定（生產模式）
   * =========================== */
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: false,
    open: false,
  },

  /* ===========================
   * 依賴優化
   * =========================== */
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'zustand',
      'i18next',
      'react-i18next',
    ],
    exclude: [],
  },

  /* ===========================
   * ESBuild 設定
   * =========================== */
  esbuild: {
    // drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
  },

  /* ===========================
   * 環境變數前綴
   * =========================== */
  envPrefix: 'VITE_',
});
