"use client";

import Link from 'next/link';
import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import WorkMedia from './WorkMedia';
import { projects } from './work';
import type { SolutionGroup } from '../../services/data';

/* ---------------------------------------------------------------------------
 * ServiceIndex — bare, hairline-separated list of service areas. Big display
 * titles; hovering a row dims the others and a small image preview follows
 * the cursor (desktop only).
 * ------------------------------------------------------------------------- */

/**
 * `simple` — the home-page version: number, title and arrow only. No
 * blurbs, no prices, no cursor preview.
 */
export default function ServiceIndex({
  groups,
  simple = false,
}: {
  groups: SolutionGroup[];
  simple?: boolean;
}) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.5 });
  const y = useSpring(my, { stiffness: 260, damping: 28, mass: 0.5 });

  if (simple) {
    return (
      <ul className="border-b border-border">
        {groups.map((g, i) => (
          <li key={g.id} className="border-t border-border">
            <Link
              href={`/services/${g.id}`}
              className="group flex items-baseline gap-5 py-5 md:py-7"
            >
              <span className="w-8 shrink-0 text-[11px] tabular-nums text-muted-foreground">
                ({String(i + 1).padStart(2, '0')})
              </span>
              <span className="display-tight flex-1 text-[clamp(2rem,3.6vw,3.4rem)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                {g.title}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 self-center text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      onMouseLeave={() => setHover(null)}
    >
      <ul className="border-b border-border">
        {groups.map((g, i) => (
          <li key={g.id}>
            <Link
              href={`/services/${g.id}`}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className={cn(
                'group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-t border-border py-6 transition-opacity duration-300 md:py-8',
                hover !== null && hover !== i && 'md:opacity-30',
              )}
            >
              <span className="col-span-2 text-[11px] tabular-nums text-muted-foreground md:col-span-1">
                ({String(i + 1).padStart(2, '0')})
              </span>
              <span className="display-tight col-span-10 text-[clamp(2.2rem,5.4vw,5rem)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 md:col-span-6">
                {g.title}
              </span>
              <span className="col-span-10 col-start-3 text-sm leading-snug text-muted-foreground md:col-span-3 md:col-start-auto">
                {g.cardBlurb}
              </span>
              <span className="col-span-10 col-start-3 flex items-center gap-2 text-sm tabular-nums md:col-span-2 md:col-start-auto md:justify-end">
                {g.hint}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
          style={{ x, y }}
        >
          <AnimatePresence>
            {hover !== null && (
              <motion.div
                key="preview"
                className="-translate-x-1/2 -translate-y-1/2"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[4/5] w-52 overflow-hidden rounded-lg shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]">
                  {groups.map((g, i) => {
                    const p = projects[i % projects.length];
                    return (
                      <div
                        key={g.id}
                        className="absolute inset-0 transition-opacity duration-300"
                        style={{ opacity: hover === i ? 1 : 0 }}
                      >
                        <WorkMedia slug={p.slug} n={2 + (i % 2)} label={false} className="h-full w-full" />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
