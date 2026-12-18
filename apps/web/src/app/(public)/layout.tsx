'use client';

import { useEffect } from 'react';

/**
 * Public marketing layout — `/`, `/about`, `/services`, `/services/[group]`.
 *
 * The public surface is a light, monochrome editorial site. We force light
 * mode here (and in the root layout's pre-paint script) and wrap everything
 * in `.editorial`, which re-points the shared tokens to the off-white / ink
 * palette in globals.css. Admin + portal keep their own theme + lime brand.
 *
 * We never write to `localStorage` — the user's stored theme preference is
 * preserved for when they navigate into admin or portal.
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const root = document.documentElement;
    const hadDark = root.classList.contains('dark');
    root.classList.remove('dark');
    return () => {
      if (hadDark) root.classList.add('dark');
    };
  }, []);

  return <div className="editorial min-h-screen">{children}</div>;
}
