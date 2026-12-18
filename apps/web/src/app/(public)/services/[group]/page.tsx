"use client";

import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import EditorialNav from '@/app/(public)/components/editorial/EditorialNav';
import EditorialFooter from '@/app/(public)/components/editorial/EditorialFooter';
import { MetaLabel } from '@/app/(public)/components/editorial/primitives';
import LetsTalkBand from '@/app/(public)/components/LetsTalkBand';
import { Reveal } from '@/app/(public)/components/ui/Reveal';
import { WipeIn } from '@/app/(public)/components/ui/WipeIn';

import {
  getCategoriesByGroup,
  getGroupById,
  solutionGroups,
} from '../data';
import { CategoryAccordion } from '../components/CategoryAccordion';

/* ---------------------------------------------------------------------------
 * Solution-area detail page. Each of the six groups gets its own route via
 * this dynamic segment, e.g. /services/web, /services/design, /services/ai.
 *
 * Layout mirrors the editorial rhythm of the rest of the public surface:
 * SectionEyebrow + WipeIn h1, descriptive sub-copy, the catalog accordions
 * for this group, and the shared contact CTA at the bottom.
 * ------------------------------------------------------------------------- */

const groupNumbers: Record<string, string> = solutionGroups.reduce(
  (acc, g, i) => {
    acc[g.id] = String(i + 1).padStart(2, '0');
    return acc;
  },
  {} as Record<string, string>,
);

export default function SolutionGroupPage({
  params,
}: {
  params: Promise<{ group: string }>;
}) {
  const { group: groupId } = use(params);
  const group = getGroupById(groupId);
  if (!group) notFound();
  const cats = getCategoriesByGroup(group.id);
  const number = groupNumbers[group.id] ?? '01';

  // Index of this group in the canonical list, so "next solution" wraps.
  const idx = solutionGroups.findIndex((g) => g.id === group.id);
  const next = solutionGroups[(idx + 1) % solutionGroups.length];

  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <EditorialNav />

      {/* ============================== HERO ============================== */}
      <section className="px-5 pb-12 pt-28 md:px-8 md:pb-20 md:pt-40">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-12">
          <Link
            href="/services"
            className="meta-label inline-flex items-center gap-1 hover:text-foreground md:col-span-3"
          >
            <ArrowLeft className="h-3 w-3" />
            All services
          </Link>
          <p className="meta-label hidden md:col-span-4 md:col-start-5 md:block">{group.blurb}</p>
          <MetaLabel bare className="text-right md:col-span-2 md:col-start-11">
            ({number}/{String(solutionGroups.length).padStart(2, '0')})
          </MetaLabel>
        </div>
        <WipeIn as="h1" className="display-tight mt-6 text-[clamp(3.5rem,13vw,14rem)] font-medium">
          {group.title}
        </WipeIn>
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:hidden">{group.blurb}</p>
            <MetaLabel>{group.hint}</MetaLabel>
          </div>
        </Reveal>
      </section>

      {/* ============================== CATALOG ============================== */}
      <section id="pricing" className="px-5 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto max-w-5xl">
          <Reveal stagger={0.06} className="border-b border-border">
            {cats.map((category, i) => (
              <CategoryAccordion key={category.num} category={category} defaultOpen={i === 0} />
            ))}
          </Reveal>

          <p className="mx-auto mt-10 max-w-xl text-center text-xs leading-relaxed text-muted-foreground">
            All prices in IDR (<span className="tabular-nums">jt</span> = juta / million). The{' '}
            <span className="font-semibold text-foreground">+</span> means starting point — final
            quote depends on scope, features &amp; complexity.
          </p>
        </div>
      </section>

      {/* ============================== NEXT ============================== */}
      <section className="px-5 md:px-8">
        <Link
          href={`/services/${next.id}`}
          className="group block border-y border-border py-10 md:py-14"
        >
          <MetaLabel>Next service</MetaLabel>
          <span className="mt-4 flex items-end justify-between gap-6">
            <span className="display-tight text-[clamp(2.8rem,8vw,8rem)] transition-transform duration-500 group-hover:translate-x-3">
              {next.title}
            </span>
            <ArrowUpRight className="mb-[2vw] h-8 w-8 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-12 md:w-12" strokeWidth={1.25} />
          </span>
        </Link>
      </section>

      <LetsTalkBand />

      <EditorialFooter />
    </div>
  );
}
