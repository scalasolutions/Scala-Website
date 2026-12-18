"use client";

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { getProject, workImage, type ProjectSlug, type Tone } from './work';

/* ---------------------------------------------------------------------------
 * WorkMedia — every image slot on the public site goes through here.
 *
 * Always paints an art-directed placeholder (tone gradient + soft "subject"
 * + grain) and layers the real photo from `/public/work/<slug>/NN.jpg` on
 * top once it has loaded. If the file is missing the placeholder simply
 * stays — so the site looks intentional before photography arrives, and
 * swapping photos in needs no code change.
 * ------------------------------------------------------------------------- */

const TONES: Record<Tone, { field: string; subject: string; ink: string }> = {
  matcha: {
    field:
      'radial-gradient(120% 95% at 28% 18%, #D3DCA6 0%, #93AA5B 34%, #4D6A2C 68%, #23321A 100%)',
    subject: 'radial-gradient(closest-side, rgba(238,242,214,0.85), rgba(238,242,214,0) 70%)',
    ink: '#F1F4E4',
  },
  palais: {
    field:
      'radial-gradient(110% 100% at 72% 22%, #F5E8DF 0%, #DDB7A6 36%, #A56F60 72%, #5A3631 100%)',
    subject: 'radial-gradient(closest-side, rgba(255,244,236,0.9), rgba(255,244,236,0) 70%)',
    ink: '#FFF6F1',
  },
  organic: {
    field:
      'radial-gradient(120% 100% at 24% 72%, #EDCF9F 0%, #C47C4B 38%, #7B472A 72%, #3A2617 100%)',
    subject: 'radial-gradient(closest-side, rgba(250,231,199,0.85), rgba(250,231,199,0) 70%)',
    ink: '#FBF1E4',
  },
  slate: {
    field:
      'radial-gradient(115% 100% at 66% 24%, #DCE6EE 0%, #8FA6BA 38%, #4A6176 72%, #22303D 100%)',
    subject: 'radial-gradient(closest-side, rgba(236,243,248,0.85), rgba(236,243,248,0) 70%)',
    ink: '#EEF4F8',
  },
  stone: {
    field:
      'radial-gradient(120% 100% at 60% 28%, #E2E2DD 0%, #B3B3AC 42%, #75756F 80%, #4A4A46 100%)',
    subject: 'radial-gradient(closest-side, rgba(255,255,255,0.75), rgba(255,255,255,0) 70%)',
    ink: '#FFFFFF',
  },
  night: {
    field:
      'radial-gradient(120% 100% at 50% 18%, #3B3B39 0%, #1B1B1A 58%, #0B0B0B 100%)',
    subject: 'radial-gradient(closest-side, rgba(237,237,234,0.25), rgba(237,237,234,0) 70%)',
    ink: '#EDEDEA',
  },
};

// Deterministic "composition" per image index so placeholders vary.
const SUBJECTS = [
  { left: '18%', top: '22%', w: '62%', h: '70%' },
  { left: '42%', top: '8%', w: '48%', h: '58%' },
  { left: '6%', top: '38%', w: '54%', h: '56%' },
  { left: '30%', top: '30%', w: '44%', h: '64%' },
  { left: '52%', top: '40%', w: '40%', h: '52%' },
];

interface WorkMediaProps {
  /** Project the image belongs to — drives tone, label and file path. */
  slug?: ProjectSlug;
  /** 1-based image number inside `/work/<slug>/`. */
  n?: number;
  /** Override the tone (required when there's no slug). */
  tone?: Tone;
  /** Override the small corner label. Pass `false` to hide it. */
  label?: string | false;
  /** Explicit image path; overrides the `/work/<slug>/NN.jpg` convention. */
  src?: string;
  /** CSS object-position for the photo (e.g. 'center 30%'). */
  focus?: string;
  /** Above-the-fold image: load immediately instead of lazily. */
  eager?: boolean;
  alt?: string;
  className?: string;
  /** Classes for the inner media layer (e.g. a parallax-scaled wrapper). */
  mediaClassName?: string;
}

export default function WorkMedia({
  slug,
  n = 1,
  tone,
  label,
  src: srcOverride,
  focus,
  eager = false,
  alt,
  className,
  mediaClassName,
}: WorkMediaProps) {
  const project = slug ? getProject(slug) : undefined;
  const t = TONES[tone ?? project?.tone ?? 'stone'];
  const src = srcOverride ?? (slug ? workImage(slug, n) : undefined);
  const subject = SUBJECTS[(n - 1) % SUBJECTS.length];
  const text =
    label === false
      ? null
      : label ?? (project ? `${project.name} — ${String(n).padStart(2, '0')}` : null);

  const imgRef = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<'loading' | 'loaded' | 'missing'>('loading');

  // React may hydrate after the browser already finished (or failed) the
  // request, in which case onLoad/onError never fire — check up front.
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete) return;
    setState(img.naturalWidth > 0 ? 'loaded' : 'missing');
  }, [src]);

  return (
    <div className={cn('relative overflow-hidden', className)}>
      <div className={cn('absolute inset-0', mediaClassName)}>
        {/* Placeholder */}
        <div className="grain absolute inset-0" style={{ background: t.field }}>
          <div
            aria-hidden
            className="absolute blur-2xl"
            style={{
              left: subject.left,
              top: subject.top,
              width: subject.w,
              height: subject.h,
              background: t.subject,
            }}
          />
        </div>

        {/* Real photo, if present */}
        {src && state !== 'missing' && (
          // eslint-disable-next-line @next/next/no-img-element -- optional, convention-based asset; must fail silently
          <img
            ref={imgRef}
            src={src}
            alt={alt ?? project?.name ?? ''}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            decoding="async"
            onLoad={() => setState('loaded')}
            onError={() => setState('missing')}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
            style={{ opacity: state === 'loaded' ? 1 : 0, objectPosition: focus }}
          />
        )}
      </div>

      {text && state !== 'loaded' && (
        <span
          className="pointer-events-none absolute bottom-3 left-3 text-[10px] tracking-[0.02em]"
          style={{ color: t.ink, opacity: 0.75 }}
        >
          {text}
        </span>
      )}
    </div>
  );
}
