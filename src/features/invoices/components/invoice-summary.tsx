import { toPersianDigits } from '@/lib/persian';
import { cn } from '@/lib/utils';

import type { PublicInvoice } from '../services/invoice.schemas';
import { amountCell } from '../utils/invoice-format';

function SumRow({ label, value, total }: { label: string; value: number; total?: boolean }) {
  return (
    <tr>
      <th
        scope="row"
        className={cn(
          'w-[56%] border-t border-white/20 px-3 py-2 text-start text-[12.5px] font-bold whitespace-nowrap text-white first:border-t-0',
          total ? 'bg-invoice-brand text-[15px]' : 'bg-invoice-deep',
        )}
      >
        {label}
      </th>
      <td
        className={cn(
          'border-invoice-steel/40 border-t px-3 py-2 text-center tabular-nums',
          total ? 'text-[16px] font-black' : 'font-medium',
        )}
      >
        {amountCell(value, total)}
      </td>
    </tr>
  );
}

/** Notes box + totals (VAT only when taxPercent > 0; shipping only when charged). */
export function InvoiceSummary({ invoice }: { invoice: PublicInvoice }) {
  return (
    <section className="flex items-start justify-between gap-5 px-[6mm] pt-[6mm]">
      <div className="border-invoice-steel/40 bg-invoice-paper min-h-[34mm] flex-1 rounded-xl border px-4 py-3">
        <p className="text-[15px] font-bold">توضیحات:</p>
        {invoice.note ? (
          <p className="mt-1 text-[12.5px] whitespace-pre-line">{invoice.note}</p>
        ) : (
          <div aria-hidden className="mt-3 space-y-5">
            {[0, 1, 2].map((k) => (
              <div key={k} className="border-invoice-steel/60 border-b border-dotted" />
            ))}
          </div>
        )}
      </div>

      <table className="border-invoice-deep w-[94mm] border-separate border-spacing-0 overflow-hidden rounded-xl border-2">
        <tbody>
          <SumRow label="جمع کل کالا:" value={invoice.subtotal} />
          <SumRow label="تخفیف:" value={invoice.discountAmount} />
          {invoice.shippingCost > 0 && <SumRow label="هزینه ارسال:" value={invoice.shippingCost} />}
          {invoice.taxPercent > 0 && (
            <SumRow
              label={`مالیات بر ارزش افزوده (${toPersianDigits(invoice.taxPercent)}٪):`}
              value={invoice.taxAmount}
            />
          )}
          <SumRow label="مبلغ قابل پرداخت:" value={invoice.total} total />
        </tbody>
      </table>
    </section>
  );
}
