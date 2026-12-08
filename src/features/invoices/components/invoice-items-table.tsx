import type { ReactNode } from 'react';

import { toPersianDigits } from '@/lib/persian';
import { cn } from '@/lib/utils';

import { MIN_INVOICE_ROWS } from '../data/invoice-meta';
import type { InvoiceLine } from '../services/invoice.schemas';
import { amountCell } from '../utils/invoice-format';

const HEAD = ['ردیف', 'شرح کالا', 'تعداد', 'قیمت واحد', 'جمع کل'] as const;
const HEAD_WIDTH = ['w-[13mm]', '', 'w-[20mm]', 'w-[34mm]', 'w-[34mm]'];

function Cell({
  children,
  last,
  className,
}: {
  children?: ReactNode;
  last?: boolean;
  className?: string;
}) {
  return (
    <td
      className={cn(
        'border-invoice-steel/40 h-[8.5mm] border-t px-2 py-1',
        !last && 'border-e',
        className,
      )}
    >
      {children}
    </td>
  );
}

export function InvoiceItemsTable({ items }: { items: InvoiceLine[] }) {
  const filler = Math.max(0, MIN_INVOICE_ROWS - items.length);
  return (
    <section className="px-[6mm] pt-[7mm]">
      <table className="border-invoice-deep w-full border-separate border-spacing-0 overflow-hidden rounded-xl border-2 text-center">
        <thead className="bg-invoice-deep text-white">
          <tr>
            {HEAD.map((h, i) => (
              <th
                key={h}
                scope="col"
                className={cn(
                  'px-2 py-2.5 text-[15px] font-bold',
                  i < 4 && 'border-e border-white/30',
                  HEAD_WIDTH[i],
                )}
              >
                {h}
                {i >= 3 && <span className="block text-[11px] font-medium">(تومان)</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((line, i) => (
            <tr key={i} className="break-inside-avoid">
              <Cell className="font-bold">{toPersianDigits(i + 1)}</Cell>
              <Cell className="text-start">
                <span className="font-medium">{line.title}</span>
                {line.sku && (
                  <span className="text-foreground-muted ms-2 text-[11px]" dir="ltr">
                    {line.sku}
                  </span>
                )}
                {line.discount > 0 && (
                  <span className="text-foreground-muted block text-[11px]">
                    تخفیف ردیف: {amountCell(line.discount)} تومان
                  </span>
                )}
              </Cell>
              <Cell>
                {toPersianDigits(line.qty)}
                {line.unit !== 'عدد' && (
                  <span className="text-foreground-muted ms-1 text-[11px]">{line.unit}</span>
                )}
              </Cell>
              <Cell className="tabular-nums">{amountCell(line.unitPrice, true)}</Cell>
              <Cell className="tabular-nums" last>
                {amountCell(line.qty * line.unitPrice, true)}
              </Cell>
            </tr>
          ))}
          {Array.from({ length: filler }, (_, i) => (
            <tr key={`empty-${i}`} aria-hidden>
              <Cell className="font-bold">{toPersianDigits(items.length + i + 1)}</Cell>
              <Cell />
              <Cell />
              <Cell />
              <Cell last />
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
