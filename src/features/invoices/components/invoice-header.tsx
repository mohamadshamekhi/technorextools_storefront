import Image from 'next/image';

import { INVOICE_BRAND_EN } from '../data/invoice-meta';

/** «تکنورکس تولز» → black head + brand-colored last word. */
function splitName(name: string): [string, string] {
  const i = name.lastIndexOf(' ');
  return i > 0 ? [name.slice(0, i + 1), name.slice(i + 1)] : [name, ''];
}

export function InvoiceHeader({ sellerName }: { sellerName: string }) {
  const [head, tail] = splitName(sellerName);
  return (
    <>
      <header className="flex items-center justify-between gap-6 px-[12mm] pt-[9mm] pb-[5mm]">
        <div className="text-center">
          <p className="text-[34px] leading-tight font-black">
            <span className="text-ink">{head}</span>
            <span className="text-invoice-brand">{tail}</span>
          </p>
          <p className="text-ink text-[26px] leading-none font-black tracking-wide" dir="ltr">
            {INVOICE_BRAND_EN.main}
          </p>
          <p
            className="text-invoice-steel mt-1 flex items-center gap-3 text-sm font-bold tracking-[0.6em]"
            dir="ltr"
          >
            <span className="bg-invoice-steel/60 h-px flex-1" />
            {INVOICE_BRAND_EN.sub}
            <span className="bg-invoice-steel/60 h-px flex-1" />
          </p>
        </div>
        <span aria-hidden className="bg-invoice-brand h-24 w-px" />
        <Image
          src="/logo.svg"
          alt="لوگوی تکنورکس"
          width={239}
          height={96}
          priority
          className="h-24 w-auto"
        />
      </header>
      <div aria-hidden className="mx-[6mm] flex h-[3px]">
        <span className="bg-invoice-accent w-1/3" />
        <span className="bg-hairline flex-1" />
      </div>
    </>
  );
}
