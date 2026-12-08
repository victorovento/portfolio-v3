export const LANGS = ['en', 'es', 'fr', 'de', 'zh', 'ja'] as const;
export type Lang = (typeof LANGS)[number];

/** Native name (for the switcher), BCP 47 tag (for lang/hreflang) and og:locale. */
export const LANG_INFO: Record<Lang, { name: string; tag: string; og: string }> = {
  en: { name: 'English', tag: 'en', og: 'en_US' },
  es: { name: 'Español', tag: 'es', og: 'es_ES' },
  fr: { name: 'Français', tag: 'fr', og: 'fr_FR' },
  de: { name: 'Deutsch', tag: 'de', og: 'de_DE' },
  zh: { name: '中文', tag: 'zh-Hans', og: 'zh_CN' },
  ja: { name: '日本語', tag: 'ja', og: 'ja_JP' },
};

/** English lives at the root; every other language under /<code>. */
export const prefix = (lang: Lang) => (lang === 'en' ? '' : `/${lang}`);

/** Site path of a page in a language: localPath('es', '/projects') → '/es/projects'. */
export const localPath = (lang: Lang, path: string) =>
  path === '/' ? prefix(lang) || '/' : prefix(lang) + path;
