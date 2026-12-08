import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { InvoiceDocument, PrintButton } from '@/features/invoices';
import { getPublicInvoice } from '@/features/invoices/services/invoice.api';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ token: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token } = await params;
  const invoice = await getPublicInvoice(token);
  return buildMetadata({
    title: invoice ? `${invoice.kindLabel} ${invoice.number}` : 'فاکتور',
    description: 'نسخه‌ی قابل چاپ فاکتور / پیش‌فاکتور تکنورکس تولز',
    noindex: true,
  });
}

/**
 * Customer's printable invoice/proforma, addressed by its unguessable public token.
 * Standalone (outside `(public)`) so the store header/footer never reach the print.
 */
export default async function InvoicePage({ params }: Props) {
  const { token } = await params;
  const invoice = await getPublicInvoice(token);
  if (!invoice) notFound();

  return (
    <main className="bg-surface-sunken min-h-dvh py-6 print:bg-white print:py-0">
      <div className="mx-auto mb-4 flex w-[210mm] max-w-full items-center justify-between gap-3 px-4 print:hidden">
        <p className="text-foreground-muted text-xs">
          برای دریافت PDF، در پنجره‌ی چاپ گزینه‌ی «Save as PDF» را انتخاب کنید.
        </p>
        <PrintButton />
      </div>
      <div className="overflow-x-auto print:overflow-visible">
        <div className="mx-auto w-fit shadow-lg print:shadow-none">
          <InvoiceDocument invoice={invoice} />
        </div>
      </div>
    </main>
  );
}
