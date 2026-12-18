import { projects, type Project } from './work';

/**
 * Client logo strip. Logos are the real marks captured from each client's
 * site, rendered as one-colour masks so the strip stays monochrome.
 * Falls back to the name in the display face if a project has no logo.
 */
function ClientMark({ p }: { p: Project }) {
  if (!p.logo) {
    return <span className="display-tight text-[22px] md:text-[26px]">{p.name}</span>;
  }
  const src = `/work/${p.slug}/logo.png`;
  return (
    <span className="flex items-center gap-2.5">
      <span
        role="img"
        aria-label={p.name}
        className="block bg-current"
        style={{
          height: p.logo.height,
          width: Math.round(p.logo.height * p.logo.ratio),
          WebkitMaskImage: `url(${src})`,
          maskImage: `url(${src})`,
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />
      {p.logo.withName && (
        <span className="text-[17px] font-semibold uppercase tracking-[0.14em]">{p.name}</span>
      )}
    </span>
  );
}

export default function ClientMarquee({ label = 'Trusted by' }: { label?: string }) {
  // Repeat so the track is wider than the viewport, then duplicate for loop.
  const row = [...projects, ...projects, ...projects];
  const loop = [...row, ...row];

  return (
    <section aria-label={label} className="pb-20 md:pb-28">
      <p className="meta-label mb-8 text-center">(&nbsp;{label}&nbsp;)</p>
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track marquee-slow items-center">
          {loop.map((p, i) => (
            <div
              key={`${p.slug}-${i}`}
              aria-hidden={i >= projects.length}
              className="flex h-14 shrink-0 items-center px-10 text-foreground/45 transition-colors duration-300 hover:text-foreground md:px-16"
            >
              <ClientMark p={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
