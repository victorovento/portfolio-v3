import { Lang } from './langs';
import { Content } from './types';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { de } from './de';
import { zh } from './zh';
import { ja } from './ja';

export const CONTENT: Record<Lang, Content> = { en, es, fr, de, zh, ja };
