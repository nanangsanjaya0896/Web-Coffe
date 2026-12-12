import { cn } from '../lib/utils';

interface LogoProps {
  light?: boolean;
  stacked?: boolean;
  className?: string;
  onClick?: () => void;
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22.5" />
      <path d="M24 36V13" />
      <path d="M24 22.5c0-5.5-4.2-9-9.6-9 0 5.5 4.2 9 9.6 9Z" />
      <path d="M24 22.5c0-5.5 4.2-9 9.6-9 0 5.5-4.2 9-9.6 9Z" />
      <path d="M24 30.5c0-4.2-3.4-7-7.6-7 0 4.2 3.4 7 7.6 7Z" />
      <path d="M24 30.5c0-4.2 3.4-7 7.6-7 0 4.2-3.4 7-7.6 7Z" />
    </svg>
  );
}

export default function Logo({ light = false, stacked = false, className, onClick }: LogoProps) {
  const content = (
    <>
      <LogoMark className={cn('shrink-0', stacked ? 'h-12 w-12' : 'h-9 w-9')} />
      <span className={cn('flex flex-col', stacked ? 'items-center gap-1.5' : 'items-start gap-0.5')}>
        <span
          className={cn(
            'font-display leading-none tracking-[0.28em]',
            stacked ? 'text-xl' : 'text-[15px]',
            light ? 'text-cream-50' : 'text-espresso-900',
          )}
        >
          KIRANA ROAST
        </span>
        <span
          className={cn(
            'text-[8px] font-normal uppercase leading-none tracking-[0.42em]',
            light ? 'text-cream-100/60' : 'text-espresso-700/80',
          )}
        >
          Atelier Kopi
        </span>
      </span>
    </>
  );

  const classes = cn(
    'group inline-flex select-none items-center',
    stacked ? 'flex-col gap-3' : 'gap-3',
    light ? 'text-cream-50' : 'text-espresso-900',
    className,
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes} aria-label="Kirana Roast — kembali ke beranda">
        {content}
      </button>
    );
  }

  return (
    <a href="#beranda" className={classes} aria-label="Kirana Roast — kembali ke beranda">
      {content}
    </a>
  );
}
