export const LANGS = [
  'en', 'es', 'fr', 'de', 'pt', 'it', 'nl', 'sv', 'no', 'da', 'fi', 'pl', 'cs', 'hu', 'ro', 'el',
  'ru', 'uk', 'tr', 'ar', 'he', 'fa', 'ur', 'hi', 'bn', 'id', 'ms', 'vi', 'th', 'ko', 'ja', 'zh', 'zh-hant',
] as const;
export type Lang = (typeof LANGS)[number];

/** Languages shown directly in the footer; the rest go in "More languages". */
export const FOOTER_LANGS: Lang[] = ['en', 'es', 'fr', 'de', 'pt'];

/**
 * Native name (for the switcher), BCP 47 tag (for lang/hreflang/Intl), og:locale,
 * and whether the script runs right to left. The URL path is the key itself.
 */
export const LANG_INFO: Record<Lang, { name: string; tag: string; og: string; rtl?: true }> = {
  en: { name: 'English', tag: 'en', og: 'en_US' },
  es: { name: 'Español', tag: 'es', og: 'es_ES' },
  fr: { name: 'Français', tag: 'fr', og: 'fr_FR' },
  de: { name: 'Deutsch', tag: 'de', og: 'de_DE' },
  pt: { name: 'Português', tag: 'pt-BR', og: 'pt_BR' },
  it: { name: 'Italiano', tag: 'it', og: 'it_IT' },
  nl: { name: 'Nederlands', tag: 'nl', og: 'nl_NL' },
  sv: { name: 'Svenska', tag: 'sv', og: 'sv_SE' },
  no: { name: 'Norsk', tag: 'nb', og: 'nb_NO' },
  da: { name: 'Dansk', tag: 'da', og: 'da_DK' },
  fi: { name: 'Suomi', tag: 'fi', og: 'fi_FI' },
  pl: { name: 'Polski', tag: 'pl', og: 'pl_PL' },
  cs: { name: 'Čeština', tag: 'cs', og: 'cs_CZ' },
  hu: { name: 'Magyar', tag: 'hu', og: 'hu_HU' },
  ro: { name: 'Română', tag: 'ro', og: 'ro_RO' },
  el: { name: 'Ελληνικά', tag: 'el', og: 'el_GR' },
  ru: { name: 'Русский', tag: 'ru', og: 'ru_RU' },
  uk: { name: 'Українська', tag: 'uk', og: 'uk_UA' },
  tr: { name: 'Türkçe', tag: 'tr', og: 'tr_TR' },
  ar: { name: 'العربية', tag: 'ar', og: 'ar_AR', rtl: true },
  he: { name: 'עברית', tag: 'he', og: 'he_IL', rtl: true },
  fa: { name: 'فارسی', tag: 'fa', og: 'fa_IR', rtl: true },
  ur: { name: 'اردو', tag: 'ur', og: 'ur_PK', rtl: true },
  hi: { name: 'हिन्दी', tag: 'hi', og: 'hi_IN' },
  bn: { name: 'বাংলা', tag: 'bn', og: 'bn_BD' },
  id: { name: 'Bahasa Indonesia', tag: 'id', og: 'id_ID' },
  ms: { name: 'Bahasa Melayu', tag: 'ms', og: 'ms_MY' },
  vi: { name: 'Tiếng Việt', tag: 'vi', og: 'vi_VN' },
  th: { name: 'ไทย', tag: 'th', og: 'th_TH' },
  ko: { name: '한국어', tag: 'ko', og: 'ko_KR' },
  ja: { name: '日本語', tag: 'ja', og: 'ja_JP' },
  zh: { name: '简体中文', tag: 'zh-Hans', og: 'zh_CN' },
  'zh-hant': { name: '繁體中文', tag: 'zh-Hant', og: 'zh_TW' },
};

/** English lives at the root; every other language under /<code>. */
export const prefix = (lang: Lang) => (lang === 'en' ? '' : `/${lang}`);

/** Site path of a page in a language: localPath('es', '/projects') → '/es/projects'. */
export const localPath = (lang: Lang, path: string) =>
  path === '/' ? prefix(lang) || '/' : prefix(lang) + path;
