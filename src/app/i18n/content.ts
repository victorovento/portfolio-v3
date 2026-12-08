import { Lang } from './langs';
import { Content } from './types';

/**
 * Each language is its own lazily loaded chunk, so a visitor downloads only the
 * text for the language they are reading.
 */
export const LOADERS: Record<Lang, () => Promise<Content>> = {
  en: () => import('./en').then((m) => m.en),
  es: () => import('./es').then((m) => m.es),
  fr: () => import('./fr').then((m) => m.fr),
  de: () => import('./de').then((m) => m.de),
  pt: () => import('./pt').then((m) => m.pt),
  it: () => import('./it').then((m) => m.it),
  nl: () => import('./nl').then((m) => m.nl),
  sv: () => import('./sv').then((m) => m.sv),
  no: () => import('./no').then((m) => m.no),
  da: () => import('./da').then((m) => m.da),
  fi: () => import('./fi').then((m) => m.fi),
  pl: () => import('./pl').then((m) => m.pl),
  cs: () => import('./cs').then((m) => m.cs),
  hu: () => import('./hu').then((m) => m.hu),
  ro: () => import('./ro').then((m) => m.ro),
  el: () => import('./el').then((m) => m.el),
  ru: () => import('./ru').then((m) => m.ru),
  uk: () => import('./uk').then((m) => m.uk),
  tr: () => import('./tr').then((m) => m.tr),
  ar: () => import('./ar').then((m) => m.ar),
  he: () => import('./he').then((m) => m.he),
  fa: () => import('./fa').then((m) => m.fa),
  ur: () => import('./ur').then((m) => m.ur),
  hi: () => import('./hi').then((m) => m.hi),
  bn: () => import('./bn').then((m) => m.bn),
  id: () => import('./id').then((m) => m.id),
  ms: () => import('./ms').then((m) => m.ms),
  vi: () => import('./vi').then((m) => m.vi),
  th: () => import('./th').then((m) => m.th),
  ko: () => import('./ko').then((m) => m.ko),
  ja: () => import('./ja').then((m) => m.ja),
  zh: () => import('./zh').then((m) => m.zh),
  'zh-hant': () => import('./zh-hant').then((m) => m.zhHant),
};
