'use client';

import { Icon } from '@/components/atoms';

/** Opens the browser print dialog (choose «Save as PDF» for a PDF). Hidden in print. */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="bg-invoice-deep focus-visible:ring-invoice-accent flex min-h-11 items-center gap-2 rounded-xl px-5 py-2 text-sm font-bold text-white hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
    >
      <Icon name="doc" className="size-4" />
      چاپ / ذخیره PDF
    </button>
  );
}
