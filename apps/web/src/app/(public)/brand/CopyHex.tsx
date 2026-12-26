"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';

/** Click-to-copy colour value. Shows "Copied" for a moment after a click. */
export default function CopyHex({ value, className }: { value: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        } catch {
          /* clipboard unavailable — the value is still visible to select */
        }
      }}
      className={cn('tabular-nums underline-offset-4 hover:underline', className)}
      aria-label={`Copy ${value}`}
    >
      {copied ? 'Copied' : value}
    </button>
  );
}
