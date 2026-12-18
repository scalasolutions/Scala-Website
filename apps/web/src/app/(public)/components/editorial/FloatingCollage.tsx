"use client";

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { cn } from '@/lib/utils';
import WorkMedia from './WorkMedia';
import { MetaLabel } from './primitives';
import type { ProjectSlug } from './work';

/* ---------------------------------------------------------------------------
 * FloatingCollage — the auren intro + Brand Brain floating-UI move. A large
 * statement, with square images drifting at different depths around (and
 * partly over) it, plus a glass comment card and "For review" chip.
 * ------------------------------------------------------------------------- */

interface CollageTile {
  slug: ProjectSlug;
  n: number;
  /** Absolute placement + size. */
  className: string;
  /** Scroll travel in px — higher = feels closer. */
  depth: number;
  /** Sit above the statement text. */
  front?: boolean;
}

const DEFAULT_TILES: CollageTile[] = [
  { slug: 'francis-organic', n: 3, className: 'right-[6%] top-[4%] w-[34vw] md:right-[12%] md:w-[17vw]', depth: 140 },
  { slug: 'her-palais', n: 4, className: 'left-[3%] top-[48%] w-[26vw] md:left-[6%] md:w-[13vw]', depth: 220, front: true },
  { slug: 'usu-matcha', n: 3, className: 'bottom-[2%] left-[44%] w-[28vw] md:left-[47%] md:w-[13vw]', depth: 90 },
  { slug: 'jeun-studios', n: 3, className: 'hidden md:block left-[22%] top-[6%] md:w-[9vw]', depth: 60 },
];

function Tile({
  tile,
  progress,
  reduce,
}: {
  tile: CollageTile;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const y = useTransform(progress, [0, 1], reduce ? [0, 0] : [tile.depth, -tile.depth]);
  return (
    <motion.div
      style={{ y }}
      className={cn('absolute aspect-square', tile.front ? 'z-20' : 'z-0', tile.className)}
    >
      <WorkMedia slug={tile.slug} n={tile.n} label={false} className="h-full w-full rounded-[4px]" />
    </motion.div>
  );
}

export default function FloatingCollage({
  label,
  statement,
  tiles = DEFAULT_TILES,
  withChips = true,
}: {
  label: string;
  statement: string;
  tiles?: CollageTile[];
  withChips?: boolean;
}) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const chipY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [180, -180]);
  const cardY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, -120]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden px-5 py-32 md:px-8 md:py-44">
      {tiles.map((t) => (
        <Tile key={`${t.slug}-${t.n}`} tile={t} progress={scrollYProgress} reduce={reduce} />
      ))}

      <div className="relative z-10 mx-auto flex min-h-[60svh] max-w-5xl flex-col items-center justify-center text-center">
        <MetaLabel bare className="uppercase tracking-[0.12em]">{label}</MetaLabel>
        <p className="mt-6 text-[clamp(2rem,4.8vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.045em]">
          {statement}
        </p>
      </div>

      {withChips && (
        <>
          {/* Glass comment card — nod to the Brand Brain collaboration UI */}
          <motion.div
            style={{ y: cardY }}
            className="absolute bottom-[14%] right-[5%] z-30 hidden w-60 rounded-2xl border border-white/70 bg-white/55 p-3.5 text-left shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)] backdrop-blur-xl md:block"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0E0E0E] text-[10px] font-semibold text-white">
                HP
              </span>
              <p className="text-[12px] font-semibold">
                Her Palais <span className="font-normal text-muted-foreground">· 2h ago</span>
              </p>
            </div>
            <p className="mt-2 text-[12px] leading-snug text-foreground/80">
              Love the restraint on this one. Can we ship it this week?
            </p>
          </motion.div>

          <motion.div
            style={{ y: chipY }}
            className="absolute left-[30%] top-[30%] z-30 hidden rounded-xl border border-white/60 bg-white/40 px-4 py-2 text-[12px] font-medium shadow-[0_16px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl md:block"
          >
            For review
          </motion.div>
        </>
      )}
    </section>
  );
}
