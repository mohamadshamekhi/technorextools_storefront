import type { PublicInvoice } from '../services/invoice.schemas';

/** Printed heading per document kind (matches the paper template). */
export const INVOICE_KIND_META: Record<
  PublicInvoice['kind'],
  { title: string; en: string; numberLabel: string }
> = {
  proforma: { title: 'پیش فاکتور فروش', en: 'INVOICE', numberLabel: 'شماره فاکتور' },
  invoice: { title: 'فاکتور فروش', en: 'INVOICE', numberLabel: 'شماره فاکتور' },
};

export const INVOICE_BRAND_EN = { main: 'TECHNOREX', sub: 'TOOLS' } as const;

/** The items table is padded to at least this many rows, like the paper form. */
export const MIN_INVOICE_ROWS = 10;
