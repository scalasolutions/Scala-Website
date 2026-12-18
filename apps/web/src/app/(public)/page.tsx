"use client";

import EditorialNav from '@/app/(public)/components/editorial/EditorialNav';
import EditorialFooter from '@/app/(public)/components/editorial/EditorialFooter';
import HeroShowcase from '@/app/(public)/components/editorial/HeroShowcase';
import StatementBlock from '@/app/(public)/components/editorial/StatementBlock';
import ClientMarquee from '@/app/(public)/components/editorial/ClientMarquee';
import ProjectStack from '@/app/(public)/components/editorial/ProjectStack';
import FloatingCollage from '@/app/(public)/components/editorial/FloatingCollage';
import ServiceIndex from '@/app/(public)/components/editorial/ServiceIndex';
import {
  ArrowLink,
  CONTACT,
  MetaLabel,
  PillLink,
} from '@/app/(public)/components/editorial/primitives';
import StatsCounter from '@/app/(public)/components/StatsCounter';
import FAQAccordion from '@/app/(public)/components/FAQAccordion';
import LetsTalkBand from '@/app/(public)/components/LetsTalkBand';
import { WipeIn } from '@/app/(public)/components/ui/WipeIn';
import { solutionGroups } from '@/app/(public)/services/data';

/* ---------------------------------------------------------------------------
 * Home — editorial landing.
 *   Showcase hero → statement → client strip → stacked project cards →
 *   floating collage → service index → uptime → FAQ → contact → footer.
 * ------------------------------------------------------------------------- */

export default function LandingPage() {
  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <EditorialNav overLight />

      <HeroShowcase />

      <StatementBlock
        label="Scala Solutions"
        text="Scala Solutions — working at the intersection of brand, web and commerce. We design, build and scale the systems that move businesses forward."
      >
        <PillLink href={CONTACT.whatsapp} external>
          Let&apos;s chat
        </PillLink>
        <ArrowLink href="/services">Our services</ArrowLink>
      </StatementBlock>

      <ClientMarquee />

      <ProjectStack />

      <FloatingCollage
        label="Approach"
        statement="We create considered brands, websites and stores that balance craft, clarity and the numbers that matter."
      />

      {/* What we do */}
      <section className="px-5 py-24 md:px-8 md:py-36">
        <div className="mb-12 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <MetaLabel>Services</MetaLabel>
            <WipeIn as="h2" className="display-tight mt-5 text-[clamp(3rem,10vw,10rem)]">
              What we do
            </WipeIn>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <ArrowLink href="/services">All services</ArrowLink>
          </div>
        </div>
        <ServiceIndex groups={solutionGroups.filter((g) => g.id !== 'addons')} simple />
      </section>

      <StatsCounter eyebrow={{ number: '', label: 'By the numbers' }} />

      <div id="faq">
        <FAQAccordion eyebrow={{ number: '', label: 'Common questions' }} />
      </div>

      <LetsTalkBand />

      <EditorialFooter />
    </div>
  );
}
