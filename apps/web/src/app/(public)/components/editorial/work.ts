/* ---------------------------------------------------------------------------
 * Selected work — single source of truth for client projects shown on the
 * public site (hero mosaic, project stack, collages, hover previews).
 *
 * IMAGERY: drop real photos into `apps/web/public/work/<slug>/` named
 * `01.jpg`, `02.jpg`, `03.jpg`, … (landscape or square, ≥2000px wide ideal).
 * `WorkMedia` picks them up automatically; until a file exists it renders an
 * art-directed placeholder in the project's tone. No code change needed.
 *
 * TODO(content): years, tags and summaries are placeholders — confirm with
 * each client before launch.
 * ------------------------------------------------------------------------- */

export type Tone = 'matcha' | 'palais' | 'organic' | 'slate' | 'stone' | 'night';

export type ProjectSlug = 'usu-matcha' | 'her-palais' | 'francis-organic' | 'jeun-studios' | 'pawie';

export interface Project {
  slug: ProjectSlug;
  name: string;
  tags: string[];
  year: string;
  summary: string;
  tone: Tone;
  /** Live site (or the page we link to for this project). */
  url: string;
  /** Faint note on the hero card for what its video shows. Defaults to "Live site". */
  previewNote?: string;
  /**
   * Has a scrolling screen-recording at `/work/<slug>/preview.mp4` (+ poster
   * `preview.jpg`), shown full-bleed on the project card.
   */
  preview?: boolean;
  /**
   * Logo captured from the client's live site: `/work/<slug>/logo.png`
   * (transparent PNG; rendered as a one-colour mask on our site).
   * `ratio` = width / height; `height` = display height in px for optical
   * balance in the client strip; `withName` = mark-only logos also show
   * the name beside them.
   */
  logo?: { ratio: number; height: number; withName?: boolean };
}

export const projects: Project[] = [
  {
    slug: 'usu-matcha',
    logo: { ratio: 120 / 140, height: 30, withName: true },
    url: 'http://usumatcha.id/',
    preview: true,
    name: 'Usu Matcha',
    tags: ['Brand', 'Website', 'Commerce'],
    year: '2026',
    summary: 'A calm, ceremonial storefront for a modern matcha label.',
    tone: 'matcha',
  },
  {
    slug: 'her-palais',
    logo: { ratio: 432 / 304, height: 42 },
    url: 'https://herpalais.com/',
    preview: true,
    name: 'Her Palais',
    tags: ['Website', 'Platform', 'Operations'],
    year: '2026',
    summary: 'A refined client experience and the admin that runs it behind the scenes.',
    tone: 'palais',
  },
  {
    slug: 'francis-organic',
    logo: { ratio: 448 / 144, height: 32 },
    url: 'https://francisorganic.com/',
    preview: true,
    name: 'Francis Organic',
    tags: ['Brand', 'Website'],
    year: '2025',
    summary: 'An honest, earthy identity and site for an organic produce brand.',
    tone: 'organic',
  },
  {
    slug: 'jeun-studios',
    logo: { ratio: 232 / 128, height: 30 },
    url: 'https://jeunstudios.com/',
    preview: true,
    name: 'Jeun Studios',
    tags: ['Website', 'Commerce'],
    year: '2025',
    summary: 'A clean, catalogue-first online store built to sell — fast checkout, instant delivery.',
    tone: 'slate',
  },
  {
    slug: 'pawie',
    previewNote: 'Brand guidelines',
    logo: { ratio: 800 / 244, height: 28 },
    url: 'https://pawie.id/brand-guidelines',
    preview: true,
    name: 'Pawie',
    tags: ['Brand', 'Platform', 'App'],
    year: '2026',
    summary: 'A pet-care platform and its brand system — identity, guidelines, web store, app and admin.',
    tone: 'stone',
  },
];

export function getProject(slug: ProjectSlug): Project {
  return projects.find((p) => p.slug === slug)!;
}

export function workPreview(slug: ProjectSlug) {
  return { video: `/work/${slug}/preview.mp4`, poster: `/work/${slug}/preview.jpg` };
}

/** Conventional path for the n-th image of a project (1-based). */
export function workImage(slug: ProjectSlug, n: number): string {
  return `/work/${slug}/${String(n).padStart(2, '0')}.jpg`;
}
