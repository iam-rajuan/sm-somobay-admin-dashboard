import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import {
  toBengaliDigits,
  toEnglishDigits,
  normalizeNumericInput,
  t,
  formatNumber,
  formatCurrency,
  formatDate as formatLocalizedDate,
  formatTime,
} from './localization';
import type { Language } from '@/locales';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toBanglaDigits(num: number | string): string {
  return toBengaliDigits(num);
}

export {
  toBengaliDigits,
  toEnglishDigits,
  normalizeNumericInput,
  t,
  formatNumber,
  formatCurrency,
  formatTime,
};

export function formatBDT(amount: number, inBangla = false): string {
  return formatCurrency(amount, inBangla ? 'bn' : 'en');
}

export function formatDate(dateString: string | Date, inBanglaOrLang: boolean | Language = false): string {
  const lang: Language = typeof inBanglaOrLang === 'string'
    ? inBanglaOrLang
    : inBanglaOrLang ? 'bn' : 'en';
  return formatLocalizedDate(dateString, lang);
}

export function fmtNum(num: number, inBanglaOrLang: boolean | Language = false): string {
  const lang: Language = typeof inBanglaOrLang === 'string'
    ? inBanglaOrLang
    : inBanglaOrLang ? 'bn' : 'en';
  return formatNumber(num, lang);
}
