"use client";

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import type { ReactNode } from 'react';
import { MetaLabel } from './primitives';

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  );
}

/**
 * Centered studio statement — words ink in one by one as it scrolls through
 * the viewport. Meta label above, action slot below.
 */
export default function StatementBlock({
  label,
  text,
  children,
}: {
  label: string;
  text: string;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');

  return (
    <section className="px-5 pb-16 pt-24 text-center md:px-8 md:pb-20 md:pt-36">
      <MetaLabel>{label}</MetaLabel>
      <p
        ref={ref}
        className="mx-auto mt-6 max-w-[22ch] text-[clamp(1.7rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-[-0.03em] md:max-w-[26ch]"
      >
        {reduce
          ? text
          : words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
      </p>
      {children && <div className="mt-10 flex flex-wrap items-center justify-center gap-5">{children}</div>}
    </section>
  );
}
