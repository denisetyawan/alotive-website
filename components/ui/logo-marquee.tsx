"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

export type Logo = {
  /** Display name; also used as alt text fallback when src is provided. */
  name: string;
  /** Optional image path (e.g. "/logo/clients/meridian.svg"). If set, renders as <img>. */
  src?: string;
  /** Override alt text (defaults to name). */
  alt?: string;
};

type Props = {
  logos: Logo[];
  /** Seconds per full loop. 25–40 is the comfortable premium range. Default 32. */
  speed?: number;
  /** Tailwind gap class between items. Default "gap-12 sm:gap-16". */
  gap?: string;
  /** Optional aria-label for the marquee region. */
  ariaLabel?: string;
  className?: string;
};

/**
 * Premium horizontal marquee. CSS-only animation, seamless loop (duplicates the
 * list once), pauses on hover, respects prefers-reduced-motion, gradient edge fade.
 *
 * Swap text → image logos later by adding `src` to entries in lib/data.ts.
 */
export function LogoMarquee({
  logos,
  speed = 32,
  gap = "gap-12 sm:gap-16",
  ariaLabel = "Trusted by clients",
  className,
}: Props) {
  if (!logos.length) return null;

  // CSS variable controls keyframe duration (defined in tailwind.config.ts)
  const style = { "--marquee-duration": `${speed}s` } as CSSProperties;

  return (
    <div
      aria-label={ariaLabel}
      role="region"
      className={cn(
        "group relative overflow-hidden",
        // Soft fade on both edges — the gradient hides the seam where the loop wraps
        "[mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]",
        "[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]",
        className,
      )}
    >
      <div
        style={style}
        className={cn(
          "flex w-max animate-marquee items-center py-1",
          // Pause on hover (anywhere on the strip)
          "group-hover:[animation-play-state:paused]",
          // Respect reduced-motion: disable animation, keep content visible
          "motion-reduce:animate-none",
          gap,
        )}
      >
        {/* Original set */}
        {logos.map((logo, i) => (
          <LogoItem key={`a-${i}`} logo={logo} />
        ))}
        {/* Duplicate set — aria-hidden so screen readers don't read twice */}
        {logos.map((logo, i) => (
          <LogoItem key={`b-${i}`} logo={logo} duplicated />
        ))}
      </div>
    </div>
  );
}

function LogoItem({ logo, duplicated }: { logo: Logo; duplicated?: boolean }) {
  const shared = "shrink-0 transition-all duration-300 ease-out";

  if (logo.src) {
    return (
      <img
        src={logo.src}
        alt={duplicated ? "" : (logo.alt ?? logo.name)}
        aria-hidden={duplicated || undefined}
        // Muted by default, brighter on hover. Generous height for visual weight.
        className={cn(
          shared,
          "h-7 w-auto select-none opacity-60 grayscale hover:opacity-100 hover:grayscale-0 md:h-8",
        )}
        draggable={false}
      />
    );
  }

  return (
    <span
      aria-hidden={duplicated || undefined}
      className={cn(
        shared,
        "select-none whitespace-nowrap font-mono text-[14px] font-medium uppercase tracking-wider2 text-ink-3 hover:text-ink",
      )}
    >
      {logo.name}
    </span>
  );
}
