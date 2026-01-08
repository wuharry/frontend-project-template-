/* eslint-disable no-console */
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { rm, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

// 判斷使用者目前使用的套件管理器
const getUserAgent = () => {
  const userAgent = process.env.npm_config_user_agent || '';
  if (userAgent.startsWith('yarn')) return 'yarn';
  if (userAgent.startsWith('pnpm')) return 'pnpm';
  if (userAgent.startsWith('bun')) return 'bun';
  return 'npm';
};

const runCommand = (command: string) => {
  console.log(`⚡ 執行: ${command}`);
  execSync(command, { stdio: 'inherit' });
};

(async () => {
  try {
    console.log('🚀 開始初始化專案...');

    // 1. 詢問專案名稱
    const defaultName = path.basename(process.cwd());
    const projectName =
      (await rl.question(`📦 請輸入新專案名稱 (預設: ${defaultName}): `)) ||
      defaultName;
    rl.close();

    // 2. 移除 .git 資料夾 (切斷與模板的連結)
    if (existsSync('.git')) {
      console.log('🗑️  移除舊的 .git 紀錄...');
      await rm('.git', { recursive: true, force: true });
    }

    // 3. 重新初始化 Git
    console.log('✨ 重新初始化 Git...');
    runCommand('git init');

    // 4. 修改 package.json (取代脆弱的 sed 指令)
    console.log('📝 更新 package.json...');
    const pkgPath = path.resolve('package.json');
    const pkgData = await readFile(pkgPath, 'utf-8');
    const pkg = JSON.parse(pkgData);

    pkg.name = projectName;
    pkg.version = '0.1.0'; // 重置版本號
    delete pkg.description; // 可以選擇刪除模板描述

    await writeFile(pkgPath, JSON.stringify(pkg, null, 2));

    // 5. 根據管理器安裝依賴並初始化 Husky
    const pm = getUserAgent();
    console.log(`🔧 偵測到使用: ${pm}`);

    console.log('📦 安裝依賴...');
    runCommand(`${pm} install`);

    console.log('🐶 初始化 Husky...');
    // 各家管理器的 husky init 指令略有不同
    if (pm === 'bun') {
      runCommand('bun run husky init'); // 或者是 bun husky init
    } else if (pm === 'pnpm') {
      runCommand('pnpm exec husky init');
    } else if (pm === 'yarn') {
      runCommand('yarn husky init');
    } else {
      runCommand('npx husky init');
    }

    // 6. 第一次提交
    console.log('📸 執行首次 Commit...');
    runCommand('git add .');
    runCommand('git commit -m "feat: project init"');

    console.log(`
✅ 專案初始化完成！
👉 現在你可以開始開發了：
   ${pm} run dev
    `);
  } catch (error) {
    console.error('❌ 初始化失敗:', error);
    process.exit(1);
  }
})();
