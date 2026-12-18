"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import { MetaLabel } from './primitives';

const LINKS = [
  { href: '/#work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

/**
 * Minimal editorial nav. Small type, logo left, links right.
 *
 * `overHero` — the page opens on a full-bleed image: the nav sits
 * transparent in white, then flips to ink on a blurred off-white bar once
 * the hero has scrolled away. Without it the nav is ink from the start.
 *
 * `overLight` — the page opens on a light hero: the nav stays ink and
 * transparent, and only gains its blurred bar once the page scrolls.
 */
export default function EditorialNav({
  overHero = false,
  overLight = false,
}: {
  overHero?: boolean;
  overLight?: boolean;
}) {
  const reduce = useReducedMotion();
  const watch = overHero || overLight;
  const [past, setPast] = useState(!watch);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!watch) return;
    const onScroll = () =>
      setPast(overLight ? window.scrollY > 24 : window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [watch, overLight]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const light = overHero && !past && !open;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,color,backdrop-filter] duration-500',
          light ? 'text-white' : 'text-foreground',
          past && !open && 'bg-background/75 backdrop-blur-xl',
        )}
      >
        <div className="flex h-14 items-center justify-between px-5 md:px-8">
          <Link href="/" aria-label="Scala — home" className="inline-flex" onClick={() => setOpen(false)}>
            {/* Wordmark: "Scala" in the display face (Inter Tight), same cut as the hero. */}
            <span className="display-tight text-[26px] leading-none">Scala</span>
          </Link>

          <nav className="hidden items-center gap-7 text-[13px] md:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="opacity-90 transition-opacity hover:opacity-50">
                {l.label}
              </Link>
            ))}
            <Link
              href="/login"
              className={cn(
                'rounded-full border px-3 py-1 transition-colors',
                light
                  ? 'border-white/40 hover:bg-white hover:text-black'
                  : 'border-foreground/20 hover:bg-foreground hover:text-background',
              )}
            >
              Client login
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="text-[13px] md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-background px-5 pb-8 pt-24 md:hidden"
            initial={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col">
              {[...LINKS, { href: '/login', label: 'Client login' }].map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={reduce ? false : { y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display-tight block border-b border-border py-3 text-[13vw]"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="flex justify-between">
              <MetaLabel>Scala Solutions</MetaLabel>
              <MetaLabel bare>({new Date().getFullYear()})</MetaLabel>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
