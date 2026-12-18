"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

import { WipeIn } from './ui/WipeIn';
import { MetaLabel } from './editorial/primitives';
import { projects } from './editorial/work';
import { solutionGroups } from '../services/data';

/* ---------------------------------------------------------------------------
 * By the numbers — editorial figure grid. Four oversized display numbers in
 * a hairline grid; each counts up once when the row scrolls into view.
 * ------------------------------------------------------------------------- */

interface Stat {
  value: number;
  decimals?: number;
  pad?: number;
  suffix?: string;
  label: string;
  note: string;
}

const STATS: Stat[] = [
  { value: 99.9, decimals: 1, suffix: '%', label: 'Uptime', note: 'Across every site we host and maintain.' },
  { value: 48, suffix: 'h', label: 'To proposal', note: 'From your first message to a fixed quote.' },
  { value: projects.length, pad: 2, label: 'Brands launched', note: 'Brand, web and commerce — shipped and live.' },
  { value: solutionGroups.length, pad: 2, label: 'Service areas', note: 'Design, build, hosting, growth and AI under one roof.' },
];

function Figure({ stat, start, index }: { stat: Stat; start: boolean; index: number }) {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(reduce ? stat.value : 0);

  useEffect(() => {
    if (!start || reduce) return;
    const duration = 1400;
    const t0 = performance.now() + index * 120;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.max(0, Math.min((now - t0) / duration, 1));
      setCurrent(stat.value * (1 - Math.pow(1 - t, 4)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, reduce, stat.value, index]);

  let text = current.toFixed(stat.decimals ?? 0);
  if (stat.pad && !stat.decimals) text = text.padStart(stat.pad, '0');

  return (
    <motion.div
      className="flex flex-col border-t border-border pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0 md:first:border-l-0 md:first:pl-0"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={start ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-baseline justify-between text-[11px] text-muted-foreground">
        <span>({String(index + 1).padStart(2, '0')})</span>
        <span>{stat.label}</span>
      </div>
      <p
        className="display-tight mt-8 text-[clamp(4rem,9vw,9.5rem)] tabular-nums md:mt-16"
        aria-label={`${stat.value}${stat.suffix ?? ''} ${stat.label}`}
      >
        {text}
        {stat.suffix && <span className="text-[0.45em] align-top ml-1 tracking-[-0.03em]">{stat.suffix}</span>}
      </p>
      <p className="mt-4 max-w-[22ch] text-sm leading-snug text-muted-foreground">{stat.note}</p>
    </motion.div>
  );
}

export default function StatsCounter({
  eyebrow,
}: {
  eyebrow?: { number: string; label: string };
} = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section className="px-5 py-24 md:px-8 md:py-36">
      <div className="mb-14 grid grid-cols-1 gap-6 md:mb-24 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <MetaLabel>{eyebrow?.label ?? 'By the numbers'}</MetaLabel>
          <WipeIn as="h2" className="display-tight mt-5 text-[clamp(3rem,8vw,8rem)]">
            Numbers that
            <br />
            hold up.
          </WipeIn>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-muted-foreground md:col-span-4 md:justify-self-end">
          Built to perform after launch day — measured, maintained and accountable.
        </p>
      </div>

      <div ref={ref} className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
        {STATS.map((s, i) => (
          <Figure key={s.label} stat={s} start={inView} index={i} />
        ))}
      </div>
    </section>
  );
}
