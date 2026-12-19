export const repository = 'https://github.com/warbr1ng3r/eruo'
export const locales = {
  en: {
    description: 'Find a competition, choose a track, and turn your research into a plan.',
    navigation: 'Site navigation',
    install: 'Install Eruo',
    headline: ['From search', 'to a plan.'],
    intro: 'Eruo finds competitions, reviews tracks, and compares approaches. You decide the direction at each step.',
    action: 'Build a prompt',
    workflow: 'How Eruo works',
    columns: ['Competitions', 'Tracks', 'Approaches', 'Plan'],
    chosen: 'Chosen path',
    builder: 'Scout prompt builder',
    instructions: 'Pick a starting block, add the criteria that matter to you, and paste the prompt into an agent with Eruo installed.',
    start: 'Start here',
    criteria: 'Add your criteria',
    criteriaHint: 'Select the blocks you need, then edit which conditions are required or preferred.',
    block: 'Copy block',
    preview: 'Your prompt',
    editPrompt: 'Edit the request here, including any criteria of your own.',
    copy: 'Copy prompt',
    copied: 'Copied.',
    empty: 'Add some text before copying.',
    copyFailed: 'Select the text and copy it manually.',
    blockCopyFailed: 'Add this block, then copy its text from the prompt.',
    privacy: 'Your answers stay on this page.',
    footer: 'Open source on GitHub',
  },
  ru: {
    description: 'Найдите соревнование, выберите трек и превратите исследование в план.',
    navigation: 'Навигация по сайту',
    install: 'Установить Eruo',
    headline: ['От поиска', 'до плана.'],
    intro: 'Eruo подбирает соревнования, разбирает треки и сравнивает подходы. Вы выбираете направление на каждом шаге.',
    action: 'Собрать промпт',
    workflow: 'Как работает Eruo',
    columns: ['Соревнования', 'Треки', 'Подходы', 'План'],
    chosen: 'Выбранный путь',
    builder: 'Конструктор промптов для Scout',
    instructions: 'Выберите стартовый блок, добавьте нужные критерии и вставьте запрос в чат с агентом, где установлен Eruo.',
    start: 'С чего начать',
    criteria: 'Ваши критерии',
    criteriaHint: 'Отметьте нужные блоки. В промпте можно изменить, какие условия обязательны.',
    block: 'Копировать блок',
    preview: 'Ваш промпт',
    editPrompt: 'Редактируйте запрос и дописывайте свои критерии прямо здесь.',
    copy: 'Копировать промпт',
    copied: 'Скопировано.',
    empty: 'Добавьте текст перед копированием.',
    copyFailed: 'Выделите текст и скопируйте вручную.',
    blockCopyFailed: 'Добавьте блок, чтобы скопировать его текст из промпта.',
    privacy: 'Ваши ответы остаются на этой странице.',
    footer: 'Исходный код на GitHub',
  },
  zh: {
    description: '找到适合的比赛，选择赛道，把研究结果变成行动计划。',
    navigation: '网站导航',
    install: '安装 Eruo',
    headline: ['从寻找比赛', '到制定计划。'],
    intro: 'Eruo 帮你寻找比赛、梳理赛道并比较可行方案。每一步都由你选择下一步的方向。',
    action: '构建提示词',
    workflow: 'Eruo 如何工作',
    columns: ['比赛', '赛道', '方案', '计划'],
    chosen: '选定的路径',
    builder: 'Scout 提示词构建器',
    instructions: '选择起始模块，添加筛选条件，再将生成的提示词粘贴到已安装 Eruo 的智能体中。',
    start: '选择起点',
    criteria: '筛选条件',
    criteriaHint: '勾选所需模块，再在提示词中标明哪些条件是必需的、哪些是优先的。',
    block: '复制模块',
    preview: '你的提示词',
    editPrompt: '在这里直接编辑提示词，也可以写入自定义条件。',
    copy: '复制提示词',
    copied: '已复制。',
    empty: '请先输入要复制的文字。',
    copyFailed: '请选择文字并手动复制。',
    blockCopyFailed: '请先添加此模块，再从提示词中复制它的内容。',
    privacy: '你输入的内容仅保留在此页面。',
    footer: '在 GitHub 上查看源代码',
  },
}

export type Locale = keyof typeof locales

export const languages: { locale: Locale; tag: string; label: string; name: string; path: string }[] = [
  { locale: 'en', tag: 'en', label: 'EN', name: 'English', path: '/' },
  { locale: 'ru', tag: 'ru', label: 'RU', name: 'Русский', path: '/ru/' },
  { locale: 'zh', tag: 'zh-Hans', label: '中文', name: '简体中文', path: '/zh/' },
]

const sources = import.meta.glob<string>('../../docs/SCOUT_PROMPTS*.md', {
  eager: true,
  import: 'default',
  query: '?raw',
})

export function promptBlocks(locale: Locale) {
  const suffix = locale === 'en' ? '' : `_${locale}`
  const markdown = sources[`../../docs/SCOUT_PROMPTS${suffix}.md`]
  const blocks = Array.from(markdown.matchAll(/^### ([^\r\n]+)\r?\n\r?\n```text\r?\n([\s\S]*?)\r?\n```$/gm), match => ({
    title: match[1],
    text: match[2],
  }))
  const [first, second, ...criteria] = blocks
  if (blocks.length !== [...markdown.matchAll(/^### /gm)].length
    || !first?.text.startsWith('$eruo-scout ') || !second?.text.startsWith('$eruo-scout ')
    || criteria.length === 0 || criteria.some(block => block.text.startsWith('$eruo-scout '))
    || blocks.length !== [...sources['../../docs/SCOUT_PROMPTS.md'].matchAll(/^### /gm)].length) {
    throw new Error(`Invalid or untranslated Scout prompt blocks for ${locale}`)
  }
  return { starters: [first, second], criteria }
}
