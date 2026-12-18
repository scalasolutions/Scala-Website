"use client";

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

import EditorialNav from '@/app/(public)/components/editorial/EditorialNav';
import EditorialFooter from '@/app/(public)/components/editorial/EditorialFooter';
import FloatingCollage from '@/app/(public)/components/editorial/FloatingCollage';
import WorkMedia from '@/app/(public)/components/editorial/WorkMedia';
import { MetaLabel } from '@/app/(public)/components/editorial/primitives';
import LetsTalkBand from '@/app/(public)/components/LetsTalkBand';
import { Reveal } from '@/app/(public)/components/ui/Reveal';
import { WipeIn } from '@/app/(public)/components/ui/WipeIn';

/* ---------------------------------------------------------------------------
 * About — auren-style opener (full-bleed image, giant cropped wordmark,
 * three-column meta row), a floating collage statement, then principles as
 * big numbered rows.
 * ------------------------------------------------------------------------- */

const PRINCIPLES = [
  {
    title: 'Fixed quotes, no surprises.',
    body: 'Every number on the site is a starting point. We agree a fixed price before any work begins — so the scope is clear and the invoice never moves.',
  },
  {
    title: 'Built to grow with you.',
    body: 'Brands, websites, stores and internal tools shipped on foundations that hold up as you scale — not throwaway templates you outgrow in a year.',
  },
  {
    title: 'A direct line, always.',
    body: 'You work directly with the people designing and building it. No account-manager telephone game — just a tight loop from brief to launch, and beyond.',
  },
];

export default function AboutPage() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 160]);

  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <EditorialNav overHero />

      {/* ============================== HERO ============================== */}
      <section className="relative h-[100svh] min-h-[600px] overflow-hidden bg-[#0E0E0E] text-white">
        <motion.div className="absolute inset-x-0 -top-[10%] -bottom-[10%]" style={{ y: imgY }}>
          <WorkMedia slug="her-palais" n={6} tone="palais" label={false} className="h-full w-full" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/30" />

        <div className="absolute inset-x-0 bottom-0 px-4 md:px-7">
          <div className="grid grid-cols-2 gap-4 pb-3 text-[11px] leading-tight md:grid-cols-12 md:pb-5">
            <p className="md:col-span-3">Scala Solutions</p>
            <p className="hidden md:col-span-4 md:col-start-5 md:block">
              Designing brands and digital products
              <br />
              with clarity, warmth and intention.
            </p>
            <p className="text-right md:col-span-2 md:col-start-11">({new Date().getFullYear()})</p>
          </div>
          <motion.h1
            className="display-tight -mb-[0.16em] text-[clamp(7rem,38vw,40rem)] font-semibold leading-[0.78] tracking-[-0.075em]"
            initial={reduce ? false : { y: '30%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            scala
          </motion.h1>
        </div>
      </section>

      <FloatingCollage
        label="Intro"
        statement="We build the brands, websites, stores and internal systems that ambitious businesses run on."
        withChips={false}
      />

      {/* ============================== PRINCIPLES ============================== */}
      <section className="px-5 py-24 md:px-8 md:py-36">
        <MetaLabel>How we work</MetaLabel>
        <WipeIn as="h2" className="display-tight mt-5 text-[clamp(3rem,8vw,8rem)]">
          Principles
        </WipeIn>
        <div className="mt-14 border-b border-border md:mt-20">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={0.05 * i}>
              <div className="grid grid-cols-12 gap-x-4 gap-y-3 border-t border-border py-8 md:py-12">
                <span className="col-span-2 text-[11px] tabular-nums text-muted-foreground md:col-span-1">
                  ({String(i + 1).padStart(2, '0')})
                </span>
                <h3 className="col-span-10 text-[clamp(1.8rem,3.6vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.04em] md:col-span-6">
                  {p.title}
                </h3>
                <p className="col-span-10 col-start-3 max-w-md text-base leading-relaxed text-muted-foreground md:col-span-5 md:col-start-auto">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <LetsTalkBand />

      <EditorialFooter />
    </div>
  );
}
