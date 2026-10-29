import { translations, Language } from '@/locales';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const BENGALI_DIGIT_MAP: Record<string, string> = {
  '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4',
  '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9',
};

const BENGALI_MONTHS_SHORT = [
  'জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে',
];

const BENGALI_MONTHS_LONG = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর',
];

/**
 * Converts English digits (0-9) to Bengali digits (০-৯).
 */
export function toBengaliDigits(input: string | number): string {
  if (input === null || input === undefined) return '';
  return String(input).replace(/[0-9]/g, (char) => BENGALI_DIGITS[+char]);
}

/**
 * Converts Bengali digits (০-৯) to English digits (0-9).
 */
export function toEnglishDigits(input: string | number): string {
  if (input === null || input === undefined) return '';
  return String(input).replace(/[০-৯]/g, (char) => BENGALI_DIGIT_MAP[char] || char);
}

/**
 * Normalizes user numeric input from either Bengali or English keyboard.
 * Strips commas, handles decimals, and returns a canonical English numeric string for calculations.
 */
export function normalizeNumericInput(input: string): string {
  if (!input) return '';
  // 1. Convert Bengali numerals to English numerals
  let val = toEnglishDigits(input);
  // 2. Remove commas, spaces, currency symbols
  val = val.replace(/[৳,\s]/g, '');
  // 3. Keep only digits, negative sign at start, and single decimal point
  val = val.replace(/[^0-9.-]/g, '');
  const parts = val.split('.');
  if (parts.length > 2) {
    val = parts[0] + '.' + parts.slice(1).join('');
  }
  return val;
}

/**
 * Resolves translation key from the dictionary.
 * Supports dot notation: t('dashboard.cash_in_hand', 'bn')
 */
export function t(
  key: string,
  lang: Language = 'bn',
  params?: Record<string, string | number>
): string {
  const dict = translations[lang] || translations.bn;
  const keys = key.split('.');
  
  let current: any = dict;
  for (const k of keys) {
    if (current && typeof current === 'object' && k in current) {
      current = current[k];
    } else {
      // Fallback to Bangla if key missing in English
      let fallback: any = translations.bn;
      for (const fbKey of keys) {
        if (fallback && typeof fallback === 'object' && fbKey in fallback) {
          fallback = fallback[fbKey];
        } else {
          fallback = null;
          break;
        }
      }
      current = fallback || key;
      break;
    }
  }

  let text = typeof current === 'string' ? current : key;

  // Interpolate params: e.g. {count} or {name}
  if (params && typeof text === 'string') {
    Object.entries(params).forEach(([pKey, pVal]) => {
      const valStr = lang === 'bn' && typeof pVal === 'number'
        ? toBengaliDigits(pVal)
        : String(pVal);
      text = text.replace(new RegExp(`\\{${pKey}\\}`, 'g'), valStr);
    });
  }

  return text;
}

/**
 * Formats a number with appropriate thousand grouping and locale digits.
 */
export function formatNumber(
  val: number | string,
  lang: Language = 'bn',
  options?: { decimals?: number; useGrouping?: boolean }
): string {
  const num = typeof val === 'number' ? val : parseFloat(toEnglishDigits(String(val))) || 0;
  const decimals = options?.decimals ?? (num % 1 !== 0 ? 2 : 0);
  const useGrouping = options?.useGrouping ?? true;

  const formattedEn = useGrouping
    ? num.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : num.toFixed(decimals);

  return lang === 'bn' ? toBengaliDigits(formattedEn) : formattedEn;
}

/**
 * Formats financial amounts with currency symbol and locale digits.
 * Example in 'bn': "৳ ১২,৫০০"
 * Example in 'en': "৳ 12,500"
 */
export function formatCurrency(
  val: number | string,
  lang: Language = 'bn',
  options?: { showSymbol?: boolean; decimals?: number }
): string {
  const symbol = options?.showSymbol !== false ? '৳ ' : '';
  const numStr = formatNumber(val, lang, { decimals: options?.decimals });
  return `${symbol}${numStr}`;
}

/**
 * Formats a Date object or ISO date string into locale-appropriate presentation.
 */
export function formatDate(
  dateInput: string | Date | undefined | null,
  lang: Language = 'bn',
  options?: { format?: 'short' | 'medium' | 'long' }
): string {
  if (!dateInput) return '—';
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return String(dateInput);

  const day = d.getDate();
  const monthIdx = d.getMonth();
  const year = d.getFullYear();

  if (lang === 'bn') {
    const dayBn = toBengaliDigits(day);
    const yearBn = toBengaliDigits(year);
    const monthBn = options?.format === 'long'
      ? BENGALI_MONTHS_LONG[monthIdx]
      : BENGALI_MONTHS_SHORT[monthIdx];
    return `${dayBn} ${monthBn}, ${yearBn}`;
  }

  const enDate = d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: options?.format === 'long' ? 'long' : 'short',
    year: 'numeric',
  });
  return enDate;
}

/**
 * Formats clock time for header/tickers.
 */
export function formatTime(
  dateInput: string | Date | undefined | null,
  lang: Language = 'bn'
): string {
  if (!dateInput) return '';
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return '';

  const timeEn = d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  if (lang === 'bn') {
    return toBengaliDigits(timeEn)
      .replace('AM', 'পূর্বাহ্ন')
      .replace('PM', 'অপরাহ্ন');
  }

  return timeEn;
}

