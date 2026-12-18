import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Tiny parenthetical label: `( Label )`. Pass `bare` to skip the parens. */
export function MetaLabel({
  children,
  className,
  bare = false,
}: {
  children: ReactNode;
  className?: string;
  bare?: boolean;
}) {
  return (
    <span className={cn('meta-label inline-block', className)}>
      {bare ? children : <>(&nbsp;{children}&nbsp;)</>}
    </span>
  );
}

/**
 * Black pill CTA with a small dot — the one button style on the public site.
 * `invert` gives the off-white pill for dark surfaces.
 */
export function PillLink({
  href,
  children,
  external = false,
  invert = false,
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  invert?: boolean;
  className?: string;
}) {
  const cls = cn(
    'group inline-flex items-center gap-2.5 rounded-full pl-4 pr-5 py-2.5 text-[13px] font-medium transition-transform duration-300 active:scale-[0.97] hover:-translate-y-0.5',
    invert ? 'bg-[#EDEDEA] text-[#0E0E0E]' : 'bg-[#0E0E0E] text-[#EDEDEA]',
    className,
  );
  const dot = (
    <span
      aria-hidden
      className={cn(
        'h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-150',
        invert ? 'bg-[#0E0E0E]' : 'bg-[#EDEDEA]',
      )}
    />
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {dot}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {dot}
      {children}
    </Link>
  );
}

/** Understated text link with an arrow, for secondary actions. */
export function ArrowLink({
  href,
  children,
  external = false,
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = cn(
    'group inline-flex items-center gap-1 text-[13px] font-medium underline-offset-4 hover:underline',
    className,
  );
  const icon = (
    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
      {icon}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
      {icon}
    </Link>
  );
}

export const CONTACT = {
  whatsapp: 'https://wa.me/61481949464',
  whatsappLabel: '+61 481 949 464',
  email: 'hello@scalasolutions.id',
};
