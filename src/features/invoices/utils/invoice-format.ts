import { formatToman } from '@/lib/persian';

const jalali = new Intl.DateTimeFormat('fa-IR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'Asia/Tehran',
});

/** ISO → `۱۴۰۵/۰۹/۱۷` */
export function formatJalaliDate(iso: string): string {
  return jalali.format(new Date(iso));
}

/** Amount cell: zero stays blank like the paper form, unless `keepZero`. */
export function amountCell(value: number, keepZero = false): string {
  return value === 0 && !keepZero ? '' : formatToman(value);
}
