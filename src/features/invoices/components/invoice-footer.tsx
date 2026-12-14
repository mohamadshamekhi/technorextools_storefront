import type { ReactNode } from 'react';

import { Icon } from '@/components/atoms';

import type { InvoiceParty } from '../services/invoice.schemas';
import styles from './invoice-document.module.css';

function Contact({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-center gap-2" dir="ltr">
      {icon}
      <span>{children}</span>
    </li>
  );
}

/** Thank-you line + slanted contact bar: mobile │ Instagram over landline. */
export function InvoiceFooter({ seller }: { seller: InvoiceParty }) {
  return (
    <>
      <footer className="mt-auto flex items-end justify-between pt-[8mm]">
        <ul
          className={`bg-invoice-deep flex h-[19mm] w-[118mm] items-center justify-center gap-6 ps-6 pe-14 text-[14px] font-medium text-white ${styles.contactBar}`}
        >
          {seller.mobile && (
            <Contact icon={<Icon name="phone" className="size-4" />}>{seller.mobile}</Contact>
          )}
          {seller.mobile && (seller.instagram || seller.phone) && (
            <li aria-hidden className="h-[11mm] w-px bg-white/40" />
          )}
          {(seller.instagram || seller.phone) && (
            <li>
              <ul className="space-y-1.5">
                {seller.instagram && (
                  <Contact icon={<Icon name="instagram" className="size-4" />}>
                    {seller.instagram}
                  </Contact>
                )}
                {seller.phone && (
                  <Contact icon={<Icon name="headset" className="size-4" />}>
                    {seller.phone}
                  </Contact>
                )}
              </ul>
            </li>
          )}
        </ul>
        <div className="mb-[6mm] flex-1 px-[10mm] text-center">
          <p className="text-[15px] font-bold">با تشکر از خرید شما</p>
          <p className="text-invoice-brand flex items-center gap-3 text-[24px] font-black">
            <span aria-hidden className="bg-invoice-steel/50 h-[2px] flex-1" />
            {seller.name}
            <span aria-hidden className="bg-invoice-steel/50 h-[2px] flex-1" />
          </p>
        </div>
      </footer>
      <div aria-hidden className="bg-invoice-accent h-[2.5mm] w-[118mm]" />
    </>
  );
}
