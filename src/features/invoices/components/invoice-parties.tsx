import { Icon } from '@/components/atoms';

import { INVOICE_KIND_META } from '../data/invoice-meta';
import type { PublicInvoice } from '../services/invoice.schemas';
import { formatJalaliDate } from '../utils/invoice-format';
import styles from './invoice-document.module.css';
import { MetaRow } from './meta-row';

/** Document meta (number, date, attachment) + title badge + customer box. */
export function InvoiceParties({ invoice }: { invoice: PublicInvoice }) {
  const meta = INVOICE_KIND_META[invoice.kind];
  const { customer } = invoice;
  const name = [customer.name, customer.companyName].filter(Boolean).join(' / ');
  const phone = [customer.mobile, customer.phone].filter(Boolean).join(' - ');
  const ids = [
    customer.nationalId && `کد/شناسه ملی: ${customer.nationalId}`,
    customer.economicCode && `کد اقتصادی: ${customer.economicCode}`,
    customer.postalCode && `کد پستی: ${customer.postalCode}`,
  ].filter(Boolean);

  return (
    <section className="flex items-start justify-between gap-6 px-[8mm] pt-[6mm]">
      <dl className="mt-12 w-[78mm] space-y-4 text-[15px]">
        <MetaRow label={`${meta.numberLabel}:`} value={invoice.number} ltr />
        <MetaRow label="تاریخ صدور:" value={formatJalaliDate(invoice.issuedAt)} />
        <MetaRow label="پیوست:" value={invoice.attachment} />
        {invoice.kind === 'proforma' && invoice.validUntil && (
          <MetaRow label="اعتبار تا:" value={formatJalaliDate(invoice.validUntil)} />
        )}
      </dl>

      <div className="w-[100mm]">
        {/* Physical left/right on purpose: the cyan sliver always forms the slanted right edge. */}
        <div className="relative h-[15mm] w-[85mm]">
          <div className={`bg-invoice-accent absolute inset-0 ${styles.badgeAccent}`} />
          <h1
            className={`bg-invoice-deep absolute inset-y-0 right-[2.5mm] left-0 flex items-center justify-center text-[24px] font-black text-white ${styles.badgePlate}`}
          >
            {meta.title}
          </h1>
        </div>
        <p
          className="text-invoice-steel mt-1.5 flex w-[85mm] items-center gap-3 text-xs font-bold tracking-[0.35em]"
          dir="ltr"
        >
          <span className="bg-invoice-steel/50 h-px flex-1" />
          {meta.en}
          <span className="bg-invoice-steel/50 h-px flex-1" />
        </p>

        <div className="border-invoice-steel/40 bg-invoice-paper mt-4 rounded-xl border px-4 py-3">
          <p className="mb-1 flex items-center gap-2 text-[15px] font-bold">
            <Icon name="user" className="size-5" />
            مشخصات مشتری:
          </p>
          <dl className="space-y-1">
            <MetaRow label="نام / شرکت:" value={name} small />
            <MetaRow label="شماره تماس:" value={phone} small ltr />
            <MetaRow label="آدرس:" value={customer.address} small />
            {ids.length > 0 && (
              <p className="text-foreground-muted pt-0.5 text-[11px]">{ids.join(' · ')}</p>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}
