import React from 'react';
import { cn } from '@/lib/utils';

interface ScalaLogoProps {
  variant?: 'mark-only' | 'full' | 'wordmark';
  theme?: 'auto' | 'light' | 'dark';
  /**
   * `brand` (default) renders the lime mark — admin, portal, invoices.
   * `mono` renders mark + wordmark in `currentColor` — the editorial public
   * site, which is monochrome by design.
   */
  tone?: 'brand' | 'mono';
  className?: string;
}

/**
 * Scala wordmark. The lime "mark" path is always pure brand lime (#CEF84E)
 * in both themes, per explicit user requirement — this is the one component
 * where the brand hex is allowed as a literal. Do not switch the mark to the
 * light-mode primary; only the wordmark fill flips with theme.
 */
export default function ScalaLogo({
  variant = 'full',
  theme = 'auto',
  tone = 'brand',
  className,
}: ScalaLogoProps) {
  // Resolve the wordmark fill class based on theme prop.
  // `auto` uses the dark variant so it follows html.dark.
  const wordmarkClass =
    theme === 'light'
      ? 'fill-zinc-900'
      : theme === 'dark'
      ? 'fill-white'
      : 'fill-zinc-900 dark:fill-white';
  const mono = tone === 'mono';

  // viewBox is cropped to the mark only when variant is 'mark-only'.
  // The original viewBox is 0 0 1312 539. The mark path lives roughly between
  // x=124 and x=415, so we tighten the viewBox to that region.
  const viewBox =
    variant === 'mark-only'
      ? '124 71 291 382'
      : variant === 'wordmark'
      ? '492 177 687 189'
      : '0 0 1312 539';

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-9 w-auto', className)}
      aria-label="Scala"
      role="img"
    >
      {/* Brand mark — always pure #CEF84E by user requirement, both themes. */}
      {variant !== 'wordmark' && (
      <path
        d="M364 71C392.167 71 415 156.514 415 262C415 367.486 392.167 453 364 453C343.793 453 326.332 408.99 318.076 345.168C317.638 341.778 312.326 341.44 311.44 344.741C294.178 409.036 265.384 454.256 241.682 450.393C231.539 448.739 223.734 438.327 218.653 421.783C217.773 418.916 213.386 418.598 212.097 421.305C202.798 440.82 189.618 453 175 453C146.833 453 124 407.781 124 352C124 296.219 146.833 251 175 251C192.351 251 207.678 268.16 216.89 294.379C217.215 295.302 218.595 295.208 218.772 294.246C233.834 212.527 268.511 149.942 296.225 154.46C302.758 155.525 308.32 160.224 312.81 167.855C314.412 170.578 319.292 169.952 319.772 166.829C328.578 109.558 345.087 71 364 71Z"
        fill={mono ? 'currentColor' : '#CEF84E'}
      />
      )}
      {variant !== 'mark-only' && (
        <path
          d="M563 365.5C519 365.5 492 342.5 492 306.25H531C531 323 543.5 332.75 562.75 332.75C579.25 332.75 589.75 326 589.75 314.25C589.75 302 578.5 294.75 553.75 289.5C512.75 280.75 493.5 263.75 493.5 235.25C493.5 203.25 518.5 183.5 558.75 183.5C600.25 183.5 626.75 206 626.75 241.25H588.5C588.5 225.5 577.5 216 559.25 216C542.5 216 532.25 223 532.25 234.5C532.25 245.25 541.5 252 568.25 258.25C611.75 268.5 630 285 630 312.75C630 345.75 604.5 365.5 563 365.5ZM722.656 365.5C680.406 365.5 650.906 336.75 650.906 296.25C650.906 256 680.656 227.25 722.656 227.25C759.156 227.25 787.156 248.5 793.156 281H756.656C750.406 267.75 738.156 259.75 723.156 259.75C702.656 259.75 688.406 274.75 688.406 296.25C688.406 317.75 702.656 332.75 723.156 332.75C739.156 332.75 752.156 323.5 757.406 309.25H794.406C787.406 343.75 759.656 365.5 722.656 365.5ZM865.283 364.5C834.283 364.5 815.033 349 815.033 323.75C815.033 299.5 832.533 283.75 859.783 283.75H907.283V277.75C907.283 264.75 897.033 256.25 882.033 256.25C869.783 256.25 860.283 262.5 858.033 271.75H821.533C826.283 243.25 848.283 227.25 881.783 227.25C921.033 227.25 944.533 248.25 944.533 283V362H916.283L912.033 346.75C900.783 358.25 884.783 364.5 865.283 364.5ZM852.533 322.25C852.533 331.25 861.033 337.25 874.033 337.25C893.033 337.25 906.783 325.25 907.533 307.5H871.533C860.033 307.5 852.533 313.25 852.533 322.25ZM979.98 362V177H1017.98V362H979.98ZM1099.66 364.5C1068.66 364.5 1049.41 349 1049.41 323.75C1049.41 299.5 1066.91 283.75 1094.16 283.75H1141.66V277.75C1141.66 264.75 1131.41 256.25 1116.41 256.25C1104.16 256.25 1094.66 262.5 1092.41 271.75H1055.91C1060.66 243.25 1082.66 227.25 1116.16 227.25C1155.41 227.25 1178.91 248.25 1178.91 283V362H1150.66L1146.41 346.75C1135.16 358.25 1119.16 364.5 1099.66 364.5ZM1086.91 322.25C1086.91 331.25 1095.41 337.25 1108.41 337.25C1127.41 337.25 1141.16 325.25 1141.91 307.5H1105.91C1094.41 307.5 1086.91 313.25 1086.91 322.25Z"
          className={mono ? 'fill-current' : wordmarkClass}
        />
      )}
    </svg>
  );
}
