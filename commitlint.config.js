/** @type {import('@commitlint/types').Formatter} */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // 1. 強制 Type 必須是以下種類 (保持分類清晰)
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'chore',
        'refactor',
        'style',
        'test',
        'docs',
        'revert',
        'perf',
      ],
    ],
    // 2. Type 必須小寫 (例如 Feat 不行，要是 feat)
    'type-case': [2, 'always', 'lower-case'],

    // 3. Scope (括號內容) 永遠設為「可選 (Optional)」，不強制
    'scope-empty': [0],

    // 4. Subject 大小寫限制：嚴格
    // 意思：禁止 (never) 使用 [句首大寫, 每個單字大寫, 帕斯卡命名, 全大寫]
    // 結果：只允許「全小寫」
    'subject-case': [
      2,
      'never',
      ['sentence-case', 'start-case', 'pascal-case', 'upper-case'],
    ],

    // 5. 結尾句號限制：嚴格
    // 意思：禁止 (never) 使用句號 (.)
    'subject-full-stop': [2, 'never', '.'],

    // 6. 放寬長度限制，避免有時候寫太長被擋
    'header-max-length': [0, 'always', 100],
  },
};
