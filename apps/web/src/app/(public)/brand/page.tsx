import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, X } from 'lucide-react';

import EditorialNav from '@/app/(public)/components/editorial/EditorialNav';
import EditorialFooter from '@/app/(public)/components/editorial/EditorialFooter';
import { ArrowLink, CONTACT, MetaLabel, PillLink } from '@/app/(public)/components/editorial/primitives';
import { WipeIn } from '@/app/(public)/components/ui/WipeIn';
import { cn } from '@/lib/utils';
import CopyHex from './CopyHex';

export const metadata: Metadata = {
  title: 'Brand guidelines — Scala Solutions',
  description: 'The Scala Solutions logo, colours and typefaces, with files to download.',
};

/* ---------------------------------------------------------------------------
 * Brand — the Scala Solutions guidelines: logo files (SVG + PNG), how to use
 * them, the colour palette, the typefaces (with download links) and the
 * small set of formats the public site is built from.
 *
 * Files live in /public/brand-assets. They were cut from the master
 * /public/scala-logo-dark.svg, tightly cropped to the artwork.
 * ------------------------------------------------------------------------- */

const ASSETS = '/brand-assets';
const ZIP = `${ASSETS}/scala-brand-assets.zip`;

/* --------------------------------- data ----------------------------------- */

const LOGOS = [
  {
    file: 'scala-logo-black',
    name: 'Logo — black',
    use: 'Primary. On white and light backgrounds.',
    bg: 'bg-white ring-1 ring-black/10',
  },
  {
    file: 'scala-logo-white',
    name: 'Logo — white',
    use: 'On ink, dark photography and video.',
    bg: 'bg-[#0E0E0E]',
  },
];

const MARKS = [
  { file: 'scala-mark-black', name: 'Mark — black', bg: 'bg-white ring-1 ring-black/10' },
  { file: 'scala-mark-white', name: 'Mark — white', bg: 'bg-[#0E0E0E]' },
  { file: 'scala-app-icon', name: 'App icon', bg: 'bg-[#F4F4F4]' },
];

const COLOURS = [
  { name: 'Ink', hex: '#0E0E0E', rgb: '14 14 14', role: 'Text, logo, buttons, dark sections.', swatch: 'bg-[#0E0E0E]', dark: true },
  { name: 'White', hex: '#FFFFFF', rgb: '255 255 255', role: 'Every page background. Never cream or off-white.', swatch: 'bg-white ring-1 ring-inset ring-black/10' },
  { name: 'Surface', hex: '#F4F4F4', rgb: '244 244 244', role: 'Cards and panels sitting on white.', swatch: 'bg-[#F4F4F4]' },
  { name: 'Muted', hex: '#6B6B6B', rgb: '107 107 107', role: 'Meta labels, captions, secondary text.', swatch: 'bg-[#6B6B6B]', dark: true },
];

const FONTS = [
  {
    name: 'Inter Tight',
    role: 'Display',
    spec: 'Medium 500 · tracking −5.5% · line height 86%',
    use: 'Wordmarks, headlines, big numbers.',
    sample: 'Aa',
    className: 'display-tight',
    href: 'https://fonts.google.com/specimen/Inter+Tight',
  },
  {
    name: 'Geist',
    role: 'Text',
    spec: 'Regular 400 / Medium 500 · 13–20px',
    use: 'Body copy, navigation, buttons, UI.',
    sample: 'Aa',
    className: 'font-sans tracking-tight',
    href: 'https://fonts.google.com/specimen/Geist',
  },
  {
    name: 'Geist Mono',
    role: 'Figures',
    spec: 'Regular 400 · tabular',
    use: 'Prices, invoice numbers, code.',
    sample: '01',
    className: 'font-mono',
    href: 'https://fonts.google.com/specimen/Geist+Mono',
  },
];

const SCALE = [
  { label: 'Display', spec: 'Inter Tight 500 · clamp(4rem, 13vw, 17rem)', node: <span className="display-tight text-[clamp(3rem,9vw,7rem)]">Scala Solutions</span> },
  { label: 'Heading', spec: 'Inter Tight 500 · clamp(3rem, 10vw, 10rem)', node: <span className="display-tight text-[clamp(2.25rem,5vw,4rem)]">What we do</span> },
  { label: 'Lead', spec: 'Geist 400 · 20–24px · tracking −1%', node: <span className="text-xl leading-snug tracking-tight md:text-2xl">Brands, websites and stores for businesses that want to look as good as they are.</span> },
  { label: 'Body', spec: 'Geist 400 · 15px · line height 1.6', node: <span className="max-w-xl text-[15px] leading-relaxed">We design, build and scale the systems that move businesses forward — from the first sketch to the admin your team uses every day.</span> },
  { label: 'Meta', spec: 'Geist 400 · 11px · Muted', node: <MetaLabel>Scala Solutions</MetaLabel> },
];

const DONTS = [
  { label: 'Stretch or squash it', style: { transform: 'scaleX(1.45)' } },
  { label: 'Recolour it', style: { filter: 'invert(32%) sepia(90%) saturate(2000%) hue-rotate(330deg)' } },
  { label: 'Rotate it', style: { transform: 'rotate(-12deg)' } },
  { label: 'Add effects', style: { filter: 'drop-shadow(6px 6px 0 rgba(14,14,14,0.35)) blur(0.6px)' } },
];

/* ------------------------------- pieces ----------------------------------- */

function Section({ id, label, title, intro, children }: { id: string; label: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-black/10 px-5 py-20 md:px-8 md:py-28">
      <div className="mb-10 grid grid-cols-1 gap-6 md:mb-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <MetaLabel>{label}</MetaLabel>
          <WipeIn as="h2" className="display-tight mt-5 text-[clamp(2.75rem,7vw,6.5rem)]">
            {title}
          </WipeIn>
        </div>
        {intro && <p className="max-w-md text-[15px] leading-relaxed text-[#6B6B6B] md:col-span-4 md:col-start-9">{intro}</p>}
      </div>
      {children}
    </section>
  );
}

function Download({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      download
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[12px] font-medium transition-colors',
        dark
          ? 'border-white/25 text-white hover:bg-white hover:text-[#0E0E0E]'
          : 'border-black/15 hover:bg-[#0E0E0E] hover:text-white',
      )}
    >
      <ArrowDown className="h-3 w-3" />
      {children}
    </a>
  );
}

function AssetTile({ file, name, use, bg, tall = false }: { file: string; name: string; use?: string; bg: string; tall?: boolean }) {
  const dark = bg.includes('#0E0E0E');
  return (
    <figure>
      <div className={cn('relative grid place-items-center overflow-hidden rounded-[16px] md:rounded-[20px]', 'aspect-[16/10]', bg)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG preview */}
        <img src={`${ASSETS}/${file}.svg`} alt={name} className={cn(tall ? (file === 'scala-app-icon' ? 'w-[30%] h-auto' : 'w-[18%] h-auto') : 'w-[58%]')} />
        <div className="absolute bottom-3 right-3 flex gap-1.5 md:bottom-4 md:right-4">
          <Download href={`${ASSETS}/${file}.svg`} dark={dark}>SVG</Download>
          <Download href={`${ASSETS}/${file}.png`} dark={dark}>PNG</Download>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-col gap-0.5 text-[13px]">
        <span className="font-medium">{name}</span>
        {use && <span className="text-[#6B6B6B]">{use}</span>}
      </figcaption>
    </figure>
  );
}

/* --------------------------------- page ----------------------------------- */

export default function BrandPage() {
  return (
    <div className="relative overflow-x-clip bg-white text-[#0E0E0E]">
      <EditorialNav />

      {/* ============================== HERO ============================== */}
      <section className="px-5 pb-16 pt-32 md:px-8 md:pb-24 md:pt-44">
        <MetaLabel>Brand guidelines</MetaLabel>
        <WipeIn as="h1" className="display-tight mt-6 text-[clamp(4rem,17vw,17rem)]">
          Scala brand
        </WipeIn>
        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-xl leading-snug tracking-tight md:col-span-6 md:text-2xl">
            Our logo, colours and typefaces, and how we put them together. Take what you need — every file is free to
            download for press, partners and clients.
          </p>
          <div className="flex flex-wrap items-center gap-4 md:col-span-5 md:col-start-8 md:justify-end">
            <a
              href={ZIP}
              download
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0E0E0E] py-2.5 pl-4 pr-5 text-[13px] font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <ArrowDown className="h-3.5 w-3.5" />
              Download all assets (.zip)
            </a>
            <nav className="flex gap-4 text-[13px]" aria-label="On this page">
              {[
                ['#logo', 'Logo'],
                ['#colour', 'Colour'],
                ['#type', 'Type'],
                ['#format', 'Format'],
              ].map(([href, label]) => (
                <a key={href} href={href} className="opacity-70 transition-opacity hover:opacity-100">
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* ============================== LOGO ============================== */}
      <Section
        id="logo"
        label="01 — Logo"
        title="The logo"
        intro="Three bars rising under one curve — steps up, the way we help businesses scale (scala is Italian for staircase). The wordmark is set in Inter Tight. Use the full logo wherever there is room; use the mark alone for avatars, favicons and tight spaces."
      >
        <div className="grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-2">
          {LOGOS.map((l) => (
            <AssetTile key={l.file} {...l} />
          ))}
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-3">
          {MARKS.map((m) => (
            <AssetTile key={m.file} {...m} tall />
          ))}
        </div>

        {/* Usage rules */}
        <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="text-[13px] font-medium">Clear space</h3>
            <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-[#6B6B6B]">
              Keep a margin of at least half the mark&apos;s width on every side. Nothing — text, edges or other logos —
              goes inside it.
            </p>
            <div className="mt-6 grid place-items-center rounded-[20px] bg-[#F4F4F4] p-8">
              <div className="relative p-[12%] outline-dashed outline-1 outline-black/25">
                {/* eslint-disable-next-line @next/next/no-img-element -- static SVG preview */}
                <img src={`${ASSETS}/scala-logo-black.svg`} alt="" className="w-56 md:w-64" />
              </div>
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h3 className="text-[13px] font-medium">Minimum size</h3>
            <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-[#6B6B6B]">
              Full logo: 80px wide on screen, 25mm in print. Mark alone: 16px on screen, 5mm in print. Smaller than
              that, the forms close up.
            </p>
            <div className="mt-6 flex items-end gap-10 rounded-[20px] bg-[#F4F4F4] p-8">
              <figure className="flex flex-col items-start gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element -- static SVG preview */}
                <img src={`${ASSETS}/scala-logo-black.svg`} alt="" className="w-[80px]" />
                <figcaption className="text-[11px] text-[#6B6B6B]">80px</figcaption>
              </figure>
              <figure className="flex flex-col items-start gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element -- static SVG preview */}
                <img src={`${ASSETS}/scala-mark-black.svg`} alt="" className="h-[16px] w-auto" />
                <figcaption className="text-[11px] text-[#6B6B6B]">16px</figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-[13px] font-medium">Don&apos;t</h3>
          <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
            {DONTS.map((d) => (
              <figure key={d.label}>
                <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[16px] bg-[#F4F4F4]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static SVG preview */}
                  <img src={`${ASSETS}/scala-logo-black.svg`} alt="" className="w-[52%]" style={d.style} />
                  <span className="absolute left-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-[#0E0E0E] text-white">
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                </div>
                <figcaption className="mt-3 text-[13px]">{d.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      {/* ============================= COLOUR ============================= */}
      <Section
        id="colour"
        label="02 — Colour"
        title="Colour"
        intro="Strictly monochrome: ink on pure white, with two greys for support. No accent colours, no cream. Click a value to copy it."
      >
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {COLOURS.map((c) => (
            <div key={c.name}>
              <div className={cn('flex aspect-[3/4] flex-col justify-between rounded-[16px] p-4 md:rounded-[20px]', c.swatch, c.dark ? 'text-white' : 'text-[#0E0E0E]')}>
                <span className="text-[13px] font-medium">{c.name}</span>
                <span className="flex flex-col items-start gap-0.5 text-[12px]">
                  <CopyHex value={c.hex} />
                  <span className="opacity-60">RGB {c.rgb}</span>
                </span>
              </div>
              <p className="mt-3 text-[13px] leading-snug text-[#6B6B6B]">{c.role}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex h-3 overflow-hidden rounded-full ring-1 ring-black/10" aria-hidden>
          <span className="w-[58%] bg-white" />
          <span className="w-[26%] bg-[#0E0E0E]" />
          <span className="w-[11%] bg-[#F4F4F4]" />
          <span className="w-[5%] bg-[#6B6B6B]" />
        </div>
        <p className="mt-3 text-[11px] text-[#6B6B6B]">Rough proportion on a typical page: mostly white, then ink, with greys for support.</p>
      </Section>

      {/* ============================== TYPE ============================== */}
      <Section
        id="type"
        label="03 — Typography"
        title="Typefaces"
        intro="Two families, both free and open source (SIL Open Font License). Inter Tight sets anything big; Geist does the reading."
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {FONTS.map((f) => (
            <div key={f.name} className="flex flex-col justify-between rounded-[20px] bg-[#F4F4F4] p-6 md:p-7">
              <div className="flex items-start justify-between">
                <span className="text-[13px] font-medium">{f.name}</span>
                <MetaLabel>{f.role}</MetaLabel>
              </div>
              <span className={cn('my-10 block text-[clamp(6rem,12vw,10rem)] leading-none', f.className)}>{f.sample}</span>
              <div>
                <p className="text-[13px]">{f.use}</p>
                <p className="mt-1 text-[12px] text-[#6B6B6B]">{f.spec}</p>
                <a
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1 rounded-full border border-black/15 px-3 py-1 text-[12px] font-medium transition-colors hover:bg-[#0E0E0E] hover:text-white"
                >
                  Download {f.name}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 divide-y divide-black/10 border-y border-black/10">
          {SCALE.map((s) => (
            <div key={s.label} className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-6">
              <div className="md:col-span-3">
                <p className="text-[13px] font-medium">{s.label}</p>
                <p className="mt-1 text-[11px] text-[#6B6B6B]">{s.spec}</p>
              </div>
              <div className="min-w-0 md:col-span-9">{s.node}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* ============================= FORMAT ============================= */}
      <Section
        id="format"
        label="04 — Format"
        title="How it comes together"
        intro="The handful of pieces every Scala page is built from. Small type, lots of white, one button style."
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-[20px] bg-[#F4F4F4] p-6 md:p-7">
            <p className="text-[13px] font-medium">Buttons</p>
            <p className="mt-1 text-[12px] text-[#6B6B6B]">Ink pill with a dot · white pill on dark · arrow link for secondary actions.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PillLink href={CONTACT.whatsapp} external>
                Let&apos;s chat
              </PillLink>
              <ArrowLink href="/services">Our services</ArrowLink>
            </div>
            <div className="mt-4 rounded-[14px] bg-[#0E0E0E] p-4">
              <PillLink href={CONTACT.whatsapp} external invert>
                Let&apos;s chat
              </PillLink>
            </div>
          </div>

          <div className="rounded-[20px] bg-[#F4F4F4] p-6 md:p-7">
            <p className="text-[13px] font-medium">Labels</p>
            <p className="mt-1 text-[12px] text-[#6B6B6B]">Section labels sit in parentheses, small and muted. Years too.</p>
            <div className="mt-8 space-y-3">
              <MetaLabel>Services</MetaLabel>
              <br />
              <MetaLabel>Jakarta — 2026</MetaLabel>
              <p className="pt-2 text-[11px] text-[#0E0E0E]/70">Brand · Web · Commerce</p>
            </div>
          </div>

          <div className="rounded-[20px] bg-[#F4F4F4] p-6 md:p-7">
            <p className="text-[13px] font-medium">Shape</p>
            <p className="mt-1 text-[12px] text-[#6B6B6B]">Generous rounding, soft long shadows, hairline rules at 12% ink.</p>
            <div className="mt-8 flex items-end gap-4">
              <div className="h-20 w-24 rounded-[20px] bg-white shadow-[0_30px_70px_-30px_rgba(14,14,14,0.45)]" />
              <div className="h-14 w-16 rounded-[12px] bg-white shadow-[0_30px_70px_-30px_rgba(14,14,14,0.45)]" />
              <div className="h-9 w-24 rounded-full bg-[#0E0E0E]" />
            </div>
            <p className="mt-5 text-[11px] text-[#6B6B6B]">Cards 20px · media 12–16px · buttons full</p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="text-[13px] font-medium">Which file to use</h3>
          </div>
          <dl className="grid grid-cols-1 gap-6 text-[15px] md:col-span-7 md:grid-cols-2">
            <div>
              <dt className="font-medium">SVG</dt>
              <dd className="mt-1 text-[#6B6B6B]">Websites, apps and anything that gets printed. Scales to any size.</dd>
            </div>
            <div>
              <dt className="font-medium">PNG</dt>
              <dd className="mt-1 text-[#6B6B6B]">Slides, documents and social posts. Transparent background, 2400px wide (marks and app icon 1024px).</dd>
            </div>
          </dl>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[20px] bg-[#0E0E0E] p-6 text-white md:p-8">
          <p className="max-w-lg text-lg leading-snug tracking-tight md:text-xl">
            Need a format that isn&apos;t here, or not sure how to use the logo? Ask us.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={ZIP}
              download
              className="inline-flex items-center gap-2 rounded-full bg-white py-2.5 pl-4 pr-5 text-[13px] font-medium text-[#0E0E0E] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <ArrowDown className="h-3.5 w-3.5" />
              All assets (.zip)
            </a>
            <a href={`mailto:${CONTACT.email}`} className="text-[13px] underline-offset-4 hover:underline">
              {CONTACT.email}
            </a>
          </div>
        </div>
      </Section>

      <EditorialFooter />
    </div>
  );
}
