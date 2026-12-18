import { WipeIn } from './ui/WipeIn';
import { Reveal } from './ui/Reveal';
import { ArrowLink, CONTACT, MetaLabel, PillLink } from './editorial/primitives';

/**
 * Closing contact CTA — giant display line, one pill, one quiet link.
 * `eyebrow` is kept for API compatibility; only its label is used.
 */
export default function LetsTalkBand({
  eyebrow,
}: {
  eyebrow?: { number: string; label: string };
} = {}) {
  return (
    <section id="contact" className="scroll-mt-16 px-5 py-28 text-center md:px-8 md:py-44">
      <MetaLabel>{eyebrow?.label ?? 'Contact'}</MetaLabel>
      <WipeIn as="h2" className="display-tight mt-6 text-[clamp(3.4rem,11.5vw,12rem)]">
        Let&apos;s make
        <br />
        something.
      </WipeIn>
      <Reveal delay={0.1}>
        <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
          Tell us what you&apos;re building. You&apos;ll have a proposal in your inbox within
          48 hours — no pressure, no obligation.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <PillLink href={CONTACT.whatsapp} external>
            Chat on WhatsApp
          </PillLink>
          <ArrowLink href={`mailto:${CONTACT.email}`}>{CONTACT.email}</ArrowLink>
        </div>
      </Reveal>
    </section>
  );
}
