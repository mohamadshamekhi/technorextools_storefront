import { cn } from '@/lib/utils';

type MetaRowProps = {
  label: string;
  value: string | null | undefined;
  small?: boolean;
  ltr?: boolean;
};

/** `label: ........ value` row with a dotted rule, as on the paper template. */
export function MetaRow({ label, value, small, ltr }: MetaRowProps) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className={cn('shrink-0 font-bold', small && 'text-[13px] font-medium')}>{label}</dt>
      <dd
        className={cn(
          'border-invoice-steel/70 min-h-[1.4em] flex-1 border-b border-dotted',
          small && 'text-[12.5px]',
        )}
      >
        {value ? (
          <span dir={ltr ? 'ltr' : undefined} className="inline-block">
            {value}
          </span>
        ) : null}
      </dd>
    </div>
  );
}
