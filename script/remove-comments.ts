/* eslint-disable no-console */
import { readdir, stat, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

// 設定要掃描的根目錄 (預設為專案根目錄)
const ROOT_DIR = process.cwd();

// 設定要忽略的資料夾
const IGNORE_DIRS = new Set([
  'node_modules',
  '.git',
  '.husky',
  'dist',
  'build',
  'coverage',
  'scripts', // 建議略過 scripts 資料夾，以免把自己這隻程式的註解也刪了
]);

// 設定要處理的副檔名
const ALLOWED_EXTS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.css',
  '.scss',
  '.html',
  '.jsonc', // 支援有註解的 json
]);

/**
 * 移除內容中的註解
 * 警告：這是基於 Regex 的簡易實作，能處理絕大多數情況，
 * 但對於字串內包含類似註解符號的情況 (例如 "http://") 雖有防護但仍需小心。
 */
function stripComments(content: string): string {
  return content.replace(
    // Regex 解釋：
    // 1. /\*[\s\S]*?\*\/  -> 匹配多行註解 /* ... */
    // 2. ([^\\:]|^)\/\/.* -> 匹配單行註解 // ... (排除 http:// 或轉義的 \//)
    /\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*$/gm,
    (match, group1) => {
      // 如果是單行註解，保留前面的字元 (例如 console.log 的括號或空格)
      if (group1) return group1;
      return '';
    },
  );
}

async function processFile(filePath: string) {
  try {
    const content = await readFile(filePath, 'utf-8');
    const newContent = stripComments(content);

    // 只有當內容有變更時才寫入，減少硬碟 I/O
    if (content !== newContent) {
      await writeFile(filePath, newContent, 'utf-8');
      console.log(`✅ Cleaned: ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error);
  }
}

async function walkDir(dir: string) {
  const files = await readdir(dir);

  for (const file of files) {
    const fullPath = join(dir, file);
    const fileStat = await stat(fullPath);

    if (fileStat.isDirectory()) {
      if (!IGNORE_DIRS.has(file)) {
        await walkDir(fullPath);
      }
    } else {
      if (ALLOWED_EXTS.has(extname(file))) {
        await processFile(fullPath);
      }
    }
  }
}

// 執行主程式
(async () => {
  console.log('🧹 Starting to remove comments...');
  await walkDir(ROOT_DIR);
  console.log('✨ Done!');
})();
