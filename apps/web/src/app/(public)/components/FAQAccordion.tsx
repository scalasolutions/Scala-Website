"use client";

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { Reveal, RevealItem } from './ui/Reveal';
import { WipeIn } from './ui/WipeIn';
import { ArrowLink, MetaLabel } from './editorial/primitives';

interface QA {
  q: string;
  a: string;
}

const faqs: QA[] = [
  {
    q: 'How fast can you start?',
    a: 'Most small projects start within a week. You get a proposal back within 48 hours of your first message, and we break ground as soon as you give the green light.',
  },
  {
    q: 'Do you only build websites, or also internal tools?',
    a: 'Both. About a third of our work is internal dashboards, CRMs, and ops tools — anything that replaces a spreadsheet or a manual workflow.',
  },
  {
    q: 'What happens after launch?',
    a: 'We hand over docs, train your team, and offer an optional small monthly care plan. No obligation — many clients self-serve and we keep the door open for changes.',
  },
  {
    q: 'How do you handle pricing?',
    a: 'We agree on the number before we start, and we get paid in milestones tied to real deliverables. If the scope evolves mid-project, we talk it through before anything changes — no hourly clocks, no creeping invoices.',
  },
  {
    q: 'Where are you based and what languages do you work in?',
    a: 'Jakarta, Indonesia. Our team works in Bahasa Indonesia and English. We answer messages during local business hours and most async queries within a few hours.',
  },
  {
    q: 'Can you work with our existing developers or designers?',
    a: 'Yes. We slot into existing teams, code reviews, and design systems all the time. We can also lead the build if your team would rather focus elsewhere.',
  },
];

/**
 * FAQ row — bare hairline row. Question in display weight, a thin plus that
 * rotates to a cross when open. No cards, no glow.
 */
function FAQRow({ item, index }: { item: QA; index: number }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <RevealItem className="border-t border-border">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="group grid w-full cursor-pointer grid-cols-12 items-baseline gap-4 py-6 text-left md:py-7"
        >
          <span className="col-span-2 text-[11px] tabular-nums text-muted-foreground md:col-span-1">
            ({String(index + 1).padStart(2, '0')})
          </span>
          <span className="col-span-9 text-xl font-medium tracking-[-0.02em] transition-opacity group-hover:opacity-60 md:col-span-10 md:text-[28px] md:leading-tight">
            {item.q}
          </span>
          <motion.span
            aria-hidden
            className="col-span-1 justify-self-end"
            animate={{ rotate: open ? 45 : 0 }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 26 }}
          >
            <Plus className="h-5 w-5" strokeWidth={1.5} />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            key="content"
            initial={reduce ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: 0.25, ease: 'easeOut' },
                  }
            }
            style={{ overflow: 'hidden' }}
          >
            <div className="grid grid-cols-12 gap-4 pb-8">
              <p className="col-span-10 col-start-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:col-start-2">
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </RevealItem>
  );
}

export default function FAQAccordion({
  eyebrow,
}: {
  eyebrow?: { number: string; label: string };
} = {}) {
  return (
    <section className="px-5 py-24 md:px-8 md:py-36">
      <div className="mb-12 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <MetaLabel>{eyebrow?.label ?? 'Common questions'}</MetaLabel>
          <WipeIn as="h2" className="display-tight mt-5 text-[clamp(3rem,8vw,8rem)]">
            Questions,
            <br />
            answered.
          </WipeIn>
        </div>
        <Reveal delay={0.15} className="md:col-span-4 md:justify-self-end">
          <ArrowLink href="#contact">Ask us anything</ArrowLink>
        </Reveal>
      </div>

      <Reveal stagger={0.05} className="border-b border-border">
        {faqs.map((item, i) => (
          <FAQRow key={item.q} item={item} index={i} />
        ))}
      </Reveal>
    </section>
  );
}
