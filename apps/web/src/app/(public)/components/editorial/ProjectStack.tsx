"use client";

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import WorkMedia from './WorkMedia';
import { MetaLabel } from './primitives';
import { WipeIn } from '../ui/WipeIn';
import { projects, workPreview, type Project } from './work';

/* ---------------------------------------------------------------------------
 * "Selected work" — giant heading, then full-bleed project cards that pin
 * and stack: each card sticks, and shrinks slightly as the next one slides
 * over it.
 * ------------------------------------------------------------------------- */

/**
 * Full-bleed screen recording of the live site. Only the card that is
 * currently open plays: it rewinds to the top of the page each time the card
 * opens and pauses as soon as the next card covers it. Loads lazily and stays
 * on its poster frame for reduced-motion users.
 */
function SiteVideo({
  project,
  active,
  reduce,
}: {
  project: Project;
  active: boolean;
  reduce: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const playing = active && inView && !reduce;
  const { video, poster } = workPreview(project.slug);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (playing) {
      if (el.preload !== 'auto') el.preload = 'auto';
      el.currentTime = 0;
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [playing]);

  return (
    <video
      ref={ref}
      src={video}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`${project.name} website, scrolling preview`}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

function StackCard({
  project,
  index,
  total,
  progress,
  active,
  reduce,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
  reduce: boolean;
}) {
  const target = 1 - (total - 1 - index) * 0.045;
  const scale = useTransform(progress, [index / total, 1], [1, reduce ? 1 : target]);
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center">
      <motion.article
        style={{ scale, top: `${index * 14}px` }}
        className="relative h-[78svh] w-full origin-top overflow-hidden rounded-[14px] md:rounded-[22px]"
      >
        <WorkMedia slug={project.slug} n={1} label={false} className="absolute inset-0" />
        {project.preview && <SiteVideo project={project} active={active} reduce={reduce} />}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/35" />

        <div className="absolute inset-x-0 top-0 flex justify-between p-4 text-[11px] text-white md:p-6">
          <span>({pad(index + 1)}/{pad(total)})</span>
          <span>{project.tags.join(' · ')}</span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-4 text-white md:flex-row md:items-end md:justify-between md:p-7">
          <h3 className="display-tight text-[clamp(3rem,9vw,9.5rem)]">{project.name}</h3>
          <div className="max-w-xs text-sm leading-snug md:pb-3 md:text-right">
            <p className="text-white/85">{project.summary}</p>
            <div className="mt-3 flex items-center gap-4 md:justify-end">
              <span className="text-[11px] text-white/60">({project.year})</span>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-medium text-black backdrop-blur transition-colors hover:bg-white"
              >
                Visit site
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectStack() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Card i is fully open (pinned, uncovered) at progress i / (n - 1).
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(projects.length - 1, Math.max(0, Math.round(v * (projects.length - 1)))));
  });

  return (
    <section id="work" className="relative scroll-mt-10">
      <div className="relative px-5 pb-6 pt-10 text-center md:px-8 md:pt-16">
        <MetaLabel>Selected work</MetaLabel>
        <WipeIn as="h2" className="display-tight mt-5 text-[clamp(4rem,14vw,14rem)]">
          Latest
          <br />
          projects
        </WipeIn>
        <div className="mt-8 flex justify-between">
          <MetaLabel bare>({String(projects.length).padStart(2, '0')}©)</MetaLabel>
          <span aria-hidden className="h-1.5 w-1.5 self-center rounded-full bg-foreground" />
        </div>
      </div>

      <div ref={ref} className="relative px-2 md:px-3">
        {projects.map((p, i) => (
          <StackCard
            key={p.slug}
            project={p}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
            active={active === i}
            reduce={reduce}
          />
        ))}
      </div>
    </section>
  );
}
