import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toBanglaDigits(num: number | string): string {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/[0-9]/g, (w) => bnDigits[+w]);
}

export function formatBDT(amount: number, inBangla = false): string {
  const formatted = new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })
    .format(amount || 0)
    .replace('BDT', '৳');

  return inBangla ? toBanglaDigits(formatted) : formatted;
}

export function formatDate(dateString: string | Date, inBangla = false): string {
  if (!dateString) return '';
  const d = new Date(dateString);
  const formatted = d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  return inBangla ? toBanglaDigits(formatted) : formatted;
}

export function fmtNum(num: number): string {
  return (num || 0).toLocaleString('en-US');
}
