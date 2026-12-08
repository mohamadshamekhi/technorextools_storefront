import { INVOICE_KIND_META } from '../data/invoice-meta';
import type { PublicInvoice } from '../services/invoice.schemas';
import styles from './invoice-document.module.css';
import { InvoiceFooter } from './invoice-footer';
import { InvoiceHeader } from './invoice-header';
import { InvoiceItemsTable } from './invoice-items-table';
import { InvoiceParties } from './invoice-parties';
import { InvoiceSummary } from './invoice-summary';

/** Printable A4 proforma / sales invoice in the Technorex paper-template layout. */
export function InvoiceDocument({ invoice }: { invoice: PublicInvoice }) {
  return (
    <article
      dir="rtl"
      aria-label={`${INVOICE_KIND_META[invoice.kind].title} ${invoice.number}`}
      className={`text-ink relative mx-auto flex min-h-[297mm] w-[210mm] flex-col overflow-hidden bg-white text-[13px] leading-relaxed ${styles.sheet}`}
    >
      {invoice.status === 'cancelled' && (
        <div
          aria-hidden
          className="border-sale text-sale pointer-events-none absolute inset-x-0 top-[40%] z-10 mx-auto w-fit -rotate-12 rounded-xl border-4 px-8 py-2 text-5xl font-black opacity-60"
        >
          باطل شده
        </div>
      )}
      <InvoiceHeader sellerName={invoice.seller.name} />
      <InvoiceParties invoice={invoice} />
      <InvoiceItemsTable items={invoice.items} />
      <InvoiceSummary invoice={invoice} />
      <InvoiceFooter seller={invoice.seller} />
    </article>
  );
}
