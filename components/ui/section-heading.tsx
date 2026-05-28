"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  label: string;
  title: ReactNode;
  lede?: string;
  /** "default" for standard editorial; "hero" for anchor/feature sections. */
  size?: "default" | "hero";
};

/**
 * Section heading with the connector-dot eyebrow decoration.
 * Consistent across all editorial sections; `size="hero"` slightly bigger
 * for anchor sections like Why Us.
 */
export function SectionHeading({ label, title, lede, size = "default" }: Props) {
  const titleSize =
    size === "hero"
      ? "text-[clamp(38px,6.6vw,72px)]"
      : "text-[clamp(32px,5.2vw,56px)]";

  return (
    <div className="mb-14 md:mb-16">
      {/* Eyebrow with connector-dot decoration */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45 }}
        className="mb-5 flex items-center gap-3"
      >
        <span aria-hidden className="block h-px w-6 bg-accent/70" />
        <span
          aria-hidden
          className="block h-1.5 w-1.5 rounded-full bg-accent-bright shadow-[0_0_8px_2px_rgba(59,130,246,0.55)]"
        />
        <span className="font-mono text-[11px] uppercase tracking-wider3 text-accent-bright">
          {label}
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.65, 0.3, 0.9] }}
        className={`max-w-[1080px] ${titleSize} font-semibold leading-[1.04] tracking-tighter3 text-ink`}
      >
        {title}
      </motion.h2>

      {lede && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.2, 0.65, 0.3, 0.9] }}
          className="mt-5 max-w-[640px] text-[16px] leading-[1.6] text-ink-2"
        >
          {lede}
        </motion.p>
      )}
    </div>
  );
}
