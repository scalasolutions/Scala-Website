"use client";

import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, Check, Truck } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { cn } from '@/lib/utils';
import { getProject, workPreview, type ProjectSlug } from './work';

/* ---------------------------------------------------------------------------
 * HeroShowcase — giant "Scala Solutions" set at the back of a light canvas,
 * with our client work floating in front of it (after the "Streamline"
 * reference):
 *  - rounded video cards of each client's homepage — their real homepage
 *    hero video where we have it (Francis, Jeun), a recording of the live
 *    site otherwise (Her Palais, Usu);
 *  - cards in the style of the store admins we build (sales chart, payment
 *    received, package shipped), each cycling on a loop. Their figures are
 *    illustrative sample data, not client numbers, and say so in a faint
 *    footnote; the video cards carry a faint note of whose site they show.
 *
 * Motion: wordmark rises, cards drift up in a stagger, then shift at
 * different depths with the pointer and scroll. Reduced motion → static.
 * ------------------------------------------------------------------------- */

const ease = [0.16, 1, 0.3, 1] as const;

/* ------------------------------ media card -------------------------------- */

type Media = {
  /** `home` = the client's own homepage hero video; `recording` = a scroll of the live site. */
  kind: 'home' | 'recording';
  video: string;
  poster: string;
};

function mediaFor(slug: ProjectSlug): Media {
  if (slug === 'francis-organic' || slug === 'jeun-studios') {
    return { kind: 'home', video: `/work/${slug}/home.mp4`, poster: `/work/${slug}/home.jpg` };
  }
  return { kind: 'recording', video: `/work/${slug}/hero.mp4`, poster: workPreview(slug).poster };
}

/** Faint footnote naming whose work (or what) a card shows. */
function Note({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={cn(
        'pointer-events-none text-[9px] tracking-[0.02em] md:text-[10px]',
        light ? 'text-white/70' : 'text-black/35',
      )}
    >
      {children}
    </span>
  );
}

function MediaCard({ slug, reduce }: { slug: ProjectSlug; reduce: boolean }) {
  const project = getProject(slug);
  const media = mediaFor(slug);
  const fit = media.kind === 'home' ? 'object-center' : 'object-top';
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} — visit the live site`}
      className="group relative block aspect-[16/10] overflow-hidden rounded-[12px] bg-[#1B1B1A] shadow-[0_30px_80px_-30px_rgba(14,14,14,0.45)] md:rounded-[16px]"
    >
      {reduce ? (
        // eslint-disable-next-line @next/next/no-img-element -- static poster for reduced motion
        <img src={media.poster} alt="" className={cn('absolute inset-0 h-full w-full object-cover', fit)} />
      ) : (
        <video
          src={media.video}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]',
            fit,
          )}
        />
      )}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-3 pb-2 md:px-3.5 md:pb-2.5">
        <Note light>{project.name}</Note>
        <Note light>{media.kind === 'home' ? 'Homepage' : (project.previewNote ?? 'Live site')}</Note>
      </div>
    </a>
  );
}

/* ------------------------------ admin cards ------------------------------- */
/* Styled after the store admins we ship (Francis / Jeun / Pawie admin):
 * white cards, small caps labels, bold tabular figures, delta chips. Each
 * one runs on a loop so the hero feels like a live dashboard. */

/** Steps 0..length-1 every `ms`; frozen at 0 for reduced motion. */
function useTick(ms: number, reduce: boolean) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setT((v) => v + 1);
    }, ms);
    return () => window.clearInterval(id);
  }, [ms, reduce]);
  return t;
}

function AdminLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-black/45 md:text-[10px]">
      {children}
    </span>
  );
}

const card =
  'rounded-[16px] bg-white p-4 shadow-[0_30px_70px_-30px_rgba(14,14,14,0.45)] ring-1 ring-black/5 md:rounded-[20px] md:p-5';

const METRICS = [
  {
    label: 'Net sales',
    value: 'Rp 48,2 jt',
    delta: 18,
    foot: ['Orders 312', 'AOV Rp 154rb'],
    series: [12, 14, 13, 18, 17, 22, 20, 26, 24, 31, 29, 36, 34, 41],
  },
  {
    label: 'Orders',
    value: '312',
    delta: 12,
    foot: ['Repeat 38%', 'Avg 22 / day'],
    series: [9, 12, 10, 11, 15, 13, 17, 16, 19, 18, 22, 21, 24, 26],
  },
  {
    label: 'Visitors',
    value: '9,4 rb',
    delta: 24,
    foot: ['Conversion 3,3%', 'Mobile 81%'],
    series: [20, 18, 24, 22, 27, 25, 31, 28, 35, 33, 38, 41, 39, 46],
  },
];

function seriesPath(series: number[], w: number, h: number) {
  const max = Math.max(...series);
  const min = Math.min(...series) * 0.6;
  const step = w / (series.length - 1);
  const pts = series.map((v, i) => [i * step, h - ((v - min) / (max - min)) * (h - 8) - 4] as const);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [x, y] = pts[i];
    d += ` Q ${px} ${py} ${(px + x) / 2} ${(py + y) / 2}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  d += ` T ${lx} ${ly}`;
  return { line: d, area: `${d} L ${w} ${h} L 0 ${h} Z`, end: { x: lx, y: ly } };
}

function SalesCard({ reduce }: { reduce: boolean }) {
  const t = useTick(5200, reduce);
  const m = METRICS[t % METRICS.length];
  const { line, area, end } = seriesPath(m.series, 200, 64);
  const swap = {
    initial: reduce ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease },
  } as const;

  return (
    <div className={card}>
      <div className="flex items-center justify-between">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={m.label} {...swap}>
            <AdminLabel>{m.label} · 14 days</AdminLabel>
          </motion.span>
        </AnimatePresence>
        <span className="flex gap-1" aria-hidden>
          {METRICS.map((x, i) => (
            <i
              key={x.label}
              className={cn(
                'h-1 rounded-full transition-all duration-500',
                i === t % METRICS.length ? 'w-4 bg-[#3B6BFF]' : 'w-1 bg-black/15',
              )}
            />
          ))}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={m.label} className="mt-3 flex items-baseline gap-2" {...swap}>
          <span className="text-[clamp(1.25rem,1.9vw,1.9rem)] font-bold leading-none tracking-tight tabular-nums text-[#0E0E0E]">
            {m.value}
          </span>
          <span className="inline-flex items-center gap-0.5 rounded bg-[#EEF3FF] px-1.5 py-0.5 text-[9px] font-semibold text-[#3B6BFF]">
            <ArrowUpRight className="h-2.5 w-2.5" />
            {m.delta}%
          </span>
        </motion.div>
      </AnimatePresence>

      <svg viewBox="0 0 200 64" preserveAspectRatio="none" className="mt-3 h-10 w-full overflow-visible md:mt-4 md:h-16" aria-hidden>
        <defs>
          <linearGradient id="hero-sales" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B6BFF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#3B6BFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-sales-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7AA2FF" />
            <stop offset="60%" stopColor="#3B6BFF" />
            <stop offset="100%" stopColor="#6D4BFF" />
          </linearGradient>
        </defs>
        {[0.33, 0.66].map((f) => (
          <line key={f} x1="0" x2="200" y1={64 * f} y2={64 * f} stroke="#E3E3E8" strokeDasharray="3 4" />
        ))}
        <motion.path
          key={`a-${t}`}
          d={area}
          fill="url(#hero-sales)"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: t === 0 ? 1.6 : 0.6 }}
        />
        <motion.path
          key={`l-${t}`}
          d={line}
          fill="none"
          stroke="url(#hero-sales-line)"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: t === 0 ? 1.1 : 0.1, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.circle
          key={`c-${t}`}
          cx={end.x}
          cy={end.y}
          r="3.5"
          fill="#6D4BFF"
          stroke="#fff"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: t === 0 ? 2.5 : 1.5 }}
        />
      </svg>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={m.label} className="mt-2 hidden justify-between text-[9px] text-black/40 md:flex" {...swap}>
          <span>{m.foot[0]}</span>
          <span>{m.foot[1]}</span>
        </motion.div>
      </AnimatePresence>
      <div className="mt-3 border-t border-black/[0.05] pt-2">
        <Note>Store admin · sample data</Note>
      </div>
    </div>
  );
}

const PAYMENTS = [
  { who: 'AR', name: 'Alya R.', order: '#10482', items: '2 items', amount: 'Rp 389.000', via: 'QRIS', tint: 'from-[#FFD8C2] to-[#F59E7A]' },
  { who: 'DK', name: 'Dimas K.', order: '#10483', items: '1 item', amount: 'Rp 245.000', via: 'BCA Virtual Account', tint: 'from-[#C9DAFF] to-[#6E8CFF]' },
  { who: 'NS', name: 'Nadia S.', order: '#10484', items: '3 items', amount: 'Rp 612.000', via: 'GoPay', tint: 'from-[#C8F0DA] to-[#4FB985]' },
];

/** One customer's payment landing — a single, large notification, on a loop. */
function PaymentCard({ reduce }: { reduce: boolean }) {
  const t = useTick(4200, reduce);
  const p = PAYMENTS[t % PAYMENTS.length];
  return (
    <div className={cn(card, 'overflow-hidden')}>
      <div className="flex items-center justify-between">
        <AdminLabel>Payment received</AdminLabel>
        <span className="relative flex h-1.5 w-1.5" aria-hidden>
          <span className="absolute inset-0 animate-ping rounded-full bg-[#4FB985]/70 motion-reduce:hidden" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-[#4FB985]" />
        </span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={p.order}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.45, ease }}
        >
          <div className="mt-4 flex items-center gap-3">
            <span
              className={cn(
                'grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[12px] font-semibold text-white',
                p.tint,
              )}
            >
              {p.who}
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[13px] font-semibold text-[#0E0E0E]">{p.name}</span>
              <span className="block text-[10px] text-black/45">
                Order {p.order} · {p.items}
              </span>
            </span>
            <span className="ml-auto text-[9px] text-black/40">just now</span>
          </div>
          <div className="mt-4 flex items-end justify-between gap-2">
            <span className="text-[clamp(1.2rem,1.7vw,1.7rem)] font-bold leading-none tracking-tight tabular-nums text-[#0E0E0E]">
              {p.amount}
            </span>
            <motion.span
              className="inline-flex items-center gap-1 rounded-full bg-[#E7F4EC] px-2.5 py-1 text-[10px] font-semibold text-[#1E6B3A]"
              initial={reduce ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18, delay: t === 0 ? 1.7 : 0.5 }}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
              Paid
            </motion.span>
          </div>
          <p className="mt-3 hidden text-[10px] text-black/40 md:block">via {p.via}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-3 border-t border-black/[0.05] pt-2">
        <Note>Store admin · sample data</Note>
      </div>
    </div>
  );
}

const STEPS = ['Paid', 'Packed', 'Shipped', 'Delivered'];
const SHIPMENTS = [
  { order: '#10479', courier: 'JNE REG' },
  { order: '#10480', courier: 'SiCepat BEST' },
  { order: '#10481', courier: 'GoSend Instant' },
];

/** A parcel moving through the delivery steps, then the next one. */
function ShippedCard({ reduce }: { reduce: boolean }) {
  const t = useTick(1300, reduce);
  // Six beats per parcel: Paid, Packed, Shipped, Delivered, hold, hold.
  const beat = reduce ? 2 : t % 6;
  const reached = Math.min(beat, STEPS.length - 1);
  const s = SHIPMENTS[Math.floor(t / 6) % SHIPMENTS.length];
  const done = reached === STEPS.length - 1;
  const eta = ['Preparing your order', 'Packed · awaiting pickup', 'On the way · arriving in 2 days', 'Delivered'][reached];

  return (
    <div className={card}>
      <div className="flex items-center justify-between">
        <AdminLabel>{done ? 'Package delivered' : 'Package shipped'}</AdminLabel>
        <motion.span
          className={cn(
            'grid h-7 w-7 place-items-center rounded-full transition-colors duration-500',
            done ? 'bg-[#E7F4EC] text-[#1E6B3A]' : 'bg-[#FFF1E6] text-[#E0782F]',
          )}
          animate={reduce || done ? { x: 0 } : { x: [0, 2, 0] }}
          transition={{ duration: 0.6, repeat: done || reduce ? 0 : Infinity }}
        >
          {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <Truck className="h-3.5 w-3.5" />}
        </motion.span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={s.order}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease }}
        >
          <p className="mt-3 text-[13px] font-semibold text-[#0E0E0E]">Order {s.order}</p>
          <p className="text-[10px] text-black/45">
            {s.courier} · {eta}
          </p>
        </motion.div>
      </AnimatePresence>
      <div className="relative mt-4">
        <div className="h-1 rounded-full bg-black/[0.06]" />
        <motion.div
          className={cn(
            'absolute inset-y-0 left-0 rounded-full bg-gradient-to-r',
            done ? 'from-[#8BD6AE] to-[#4FB985]' : 'from-[#FFB070] to-[#E0782F]',
          )}
          initial={false}
          animate={{ width: `${(reached / (STEPS.length - 1)) * 100}%` }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        />
        <div className="absolute inset-x-0 -top-[3px] flex justify-between">
          {STEPS.map((step, i) => (
            <span
              key={step}
              className={cn(
                'h-2.5 w-2.5 rounded-full border-2 border-white transition-colors duration-500',
                i <= reached ? (done ? 'bg-[#4FB985]' : 'bg-[#E0782F]') : 'bg-[#E5E5E2]',
              )}
            />
          ))}
        </div>
      </div>
      <div className="mt-2 flex justify-between text-[8px] text-black/45 md:text-[9px]">
        {STEPS.map((step, i) => (
          <span key={step} className={cn('transition-colors', i === reached && 'font-semibold text-[#0E0E0E]')}>
            {step}
          </span>
        ))}
      </div>
      <div className="mt-3 border-t border-black/[0.05] pt-2">
        <Note>Store admin · sample data</Note>
      </div>
    </div>
  );
}

/* ------------------------------ positioning ------------------------------- */

interface Float {
  key: string;
  node: ReactNode;
  /** Absolute placement + width (mobile first, then md:). */
  className: string;
  /** Parallax depth: larger = moves more with pointer and scroll. */
  depth: number;
  z: number;
}

function FloatCard({
  item,
  index,
  px,
  py,
  scrollY,
  reduce,
}: {
  item: Float;
  index: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
  scrollY: MotionValue<number>;
  reduce: boolean;
}) {
  const x = useTransform(px, (v) => (reduce ? 0 : v * item.depth * 36));
  const y = useTransform([py, scrollY], ([p, s]) =>
    reduce ? 0 : (p as number) * item.depth * 26 - (s as number) * item.depth * 0.22,
  );
  return (
    <motion.div
      className={cn('absolute', item.className)}
      style={{ zIndex: item.z }}
      initial={reduce ? false : { opacity: 0, y: 90, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.45 + index * 0.08, ease }}
    >
      <motion.div style={{ x, y }}>{item.node}</motion.div>
    </motion.div>
  );
}

function Rise({ children, delay, reduce }: { children: string; delay: number; reduce: boolean }) {
  return (
    <motion.span
      className="inline-block"
      initial={reduce ? false : { y: '60%', opacity: 0 }}
      animate={{ y: '0%', opacity: 1 }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.span>
  );
}

/* --------------------------------- hero ----------------------------------- */

export default function HeroShowcase() {
  const reduce = useReducedMotion() ?? false;
  const { scrollY } = useScroll();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });

  // Pointer parallax across the whole hero.
  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my, reduce]);

  const floats: Float[] = [
    {
      key: 'her-palais',
      node: <MediaCard slug="her-palais" reduce={reduce} />,
      className: 'left-[4%] top-[calc(50%+21vw+1.25rem)] w-[56vw] md:left-1/2 md:top-[29%] md:w-[42vw] md:-translate-x-1/2',
      depth: 0.6,
      z: 30,
    },
    {
      key: 'usu-matcha',
      node: <MediaCard slug="usu-matcha" reduce={reduce} />,
      className: 'hidden md:block md:left-[2%] md:top-[54%] md:w-[27vw]',
      depth: 1,
      z: 20,
    },
    {
      key: 'jeun-studios',
      node: <MediaCard slug="jeun-studios" reduce={reduce} />,
      className: 'hidden md:block md:right-[2%] md:top-[50%] md:w-[26vw]',
      depth: 0.9,
      z: 20,
    },
    {
      key: 'francis-organic',
      node: <MediaCard slug="francis-organic" reduce={reduce} />,
      className: 'left-[4%] bottom-[calc(50%+21vw+2.5rem)] w-[48vw] md:bottom-auto md:left-[6%] md:top-[25%] md:w-[19vw]',
      depth: 1.3,
      z: 25,
    },
    {
      key: 'sales',
      node: <SalesCard reduce={reduce} />,
      className: 'right-[4%] bottom-[calc(50%+21vw+1.25rem)] w-[42vw] md:bottom-auto md:right-[15%] md:top-[23%] md:w-[17vw]',
      depth: 1.4,
      z: 35,
    },
    {
      key: 'payment',
      node: <PaymentCard reduce={reduce} />,
      className: 'right-[4%] top-[calc(50%+21vw+2.5rem)] w-[42vw] md:right-auto md:left-[22%] md:top-[60%] md:w-[17vw]',
      depth: 1.6,
      z: 40,
    },
    {
      key: 'shipped',
      node: <ShippedCard reduce={reduce} />,
      className: 'hidden md:block md:right-[21%] md:top-[66%] md:w-[17vw]',
      depth: 1.5,
      z: 45,
    },
  ];

  return (
    <section
      className="relative h-[100svh] min-h-[640px] overflow-hidden"
      aria-label="Scala Solutions — selected client work"
    >
      {/* Giant wordmark, at the back */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-[1] -translate-y-1/2 px-3 md:top-[8.5svh] md:translate-y-0 md:px-6">
        <h1 className="display-tight text-center text-[clamp(4.2rem,23vw,9rem)] font-medium text-foreground md:whitespace-nowrap md:text-[clamp(4rem,13.2vw,17rem)]">
          <Rise delay={0.1} reduce={reduce}>
            Scala
          </Rise>
          <br className="md:hidden" />
          <span className="hidden md:inline"> </span>
          <Rise delay={0.2} reduce={reduce}>
            Solutions
          </Rise>
        </h1>
      </div>

      <div className="absolute inset-0 z-10">
        {floats.map((f, i) => (
          <FloatCard key={f.key} item={f} index={i} px={px} py={py} scrollY={scrollY} reduce={reduce} />
        ))}
      </div>

      {/* Meta row */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-[45] grid grid-cols-2 gap-4 px-5 pb-4 text-[11px] text-foreground/70 md:grid-cols-12 md:px-8 md:pb-5"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <p className="md:col-span-3">Brand · Web · Commerce</p>
        <p className="hidden md:col-span-5 md:col-start-5 md:block">
          Websites, stores and the admin systems behind them.
        </p>
        <p className="text-right md:col-span-2 md:col-start-11">(Jakarta — {new Date().getFullYear()})</p>
      </motion.div>
    </section>
  );
}
