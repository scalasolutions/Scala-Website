"use client";

import EditorialNav from '@/app/(public)/components/editorial/EditorialNav';
import EditorialFooter from '@/app/(public)/components/editorial/EditorialFooter';
import ServiceIndex from '@/app/(public)/components/editorial/ServiceIndex';
import { MetaLabel } from '@/app/(public)/components/editorial/primitives';
import LetsTalkBand from '@/app/(public)/components/LetsTalkBand';
import { Reveal } from '@/app/(public)/components/ui/Reveal';
import { WipeIn } from '@/app/(public)/components/ui/WipeIn';

import { solutionGroups } from './data';

/* ---------------------------------------------------------------------------
 * Services overview — giant heading, meta row, then the hairline service
 * index (hover preview follows the cursor). Each row leads to its pricing
 * page at /services/[group].
 * ------------------------------------------------------------------------- */

export default function ServicesPage() {
  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <EditorialNav />

      <section className="px-5 pb-12 pt-28 md:px-8 md:pb-20 md:pt-40">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-12">
          <MetaLabel className="md:col-span-3">Services</MetaLabel>
          <p className="meta-label hidden md:col-span-4 md:col-start-5 md:block">
            Six areas of work. Every number is a starting point —
            <br />
            we agree a fixed quote before anything begins.
          </p>
          <MetaLabel bare className="text-right md:col-span-2 md:col-start-11">
            ({String(solutionGroups.length).padStart(2, '0')})
          </MetaLabel>
        </div>
        <WipeIn as="h1" className="display-tight mt-6 text-[clamp(4.5rem,19vw,20rem)] font-medium">
          Services
        </WipeIn>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:hidden">
            Six areas of work. Every number is a starting point — we agree a fixed quote before
            anything begins.
          </p>
        </Reveal>
      </section>

      <section id="solutions" className="px-5 pb-12 md:px-8 md:pb-20">
        <ServiceIndex groups={solutionGroups} />
      </section>

      <LetsTalkBand />

      <EditorialFooter />
    </div>
  );
}
