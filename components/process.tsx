"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";
import { TechBackground } from "./ui/tech-background";
import { processSteps } from "@/lib/data";
import { cn } from "@/lib/cn";

export function Process() {
  const [hovered, setHovered] = useState<number | null>(null);

  // center position of dot i across a 4-column grid
  const dotLeft = (i: number) => `calc(${(i / 4) * 100}% + ${100 / 8}%)`;
  // top position of dot i down a 4-row mobile stack — handled inline per row instead

  return (
    <section
      id="how"
      className="relative overflow-hidden border-t border-line py-24 md:py-28"
    >
      <TechBackground variant="center-glow" />

      <div className="container-x relative">
        <SectionHeading
          label="How We Work"
          title="An operating model, not a project plan."
          lede="Every engagement runs through the same four-phase delivery — designed so the systems we build keep compounding value after we hand off."
        />

        {/* ===== Desktop: horizontal timeline ===== */}
        <div className="relative hidden lg:block">
          {/* Base track */}
          <div className="absolute left-0 right-0 top-[18px] h-px bg-line" aria-hidden />

          {/* Animated progress line — draws in as the section enters viewport */}
          <motion.div
            className="absolute left-0 top-[18px] h-px origin-left bg-gradient-to-r from-accent/70 to-accent-bright/70"
            style={{ right: 0 }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1] }}
            aria-hidden
          />

          {/* Hover-fill: a brighter, glowing segment that extends to the hovered dot */}
          <div
            aria-hidden
            className="absolute left-0 top-[18px] h-px bg-accent-bright transition-[width,opacity] duration-500 ease-out"
            style={{
              width: hovered !== null ? dotLeft(hovered) : "0%",
              opacity: hovered !== null ? 1 : 0,
              boxShadow: "0 0 10px 1.5px rgba(96,165,250,0.7)",
            }}
          />

          <div className="grid grid-cols-4 gap-5">
            {processSteps.map((s, i) => {
              const Icon = s.icon;
              const isActive = hovered === i;
              return (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.55,
                    delay: 0.25 + i * 0.18,
                    ease: [0.2, 0.65, 0.3, 0.9],
                  }}
                  className="pt-12"
                >
                  {/* Station dot on the line — glows when its card is hovered */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-[18px] z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-300 ease-out",
                      isActive
                        ? "scale-[1.35] border-accent-bright bg-accent-bright shadow-[0_0_16px_5px_rgba(96,165,250,0.65)]"
                        : "border-accent bg-bg",
                    )}
                    style={{ left: dotLeft(i) }}
                  />
                  <StepCard
                    step={s}
                    Icon={Icon}
                    active={isActive}
                    onHoverStart={() => setHovered(i)}
                    onHoverEnd={() => setHovered(null)}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ===== Mobile: vertical timeline ===== */}
        <div className="relative lg:hidden">
          <div className="absolute bottom-0 left-[15px] top-2 w-px bg-line" aria-hidden />
          <motion.div
            className="absolute left-[15px] top-2 w-px origin-top bg-gradient-to-b from-accent/70 to-accent-bright/70"
            style={{ bottom: 0 }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1] }}
            aria-hidden
          />

          <div className="flex flex-col gap-6">
            {processSteps.map((s, i) => {
              const Icon = s.icon;
              const isActive = hovered === i;
              return (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.2, 0.65, 0.3, 0.9] }}
                  className="relative pl-12"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-[15px] top-3 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 transition-all duration-300 ease-out",
                      isActive
                        ? "scale-[1.35] border-accent-bright bg-accent-bright shadow-[0_0_16px_5px_rgba(96,165,250,0.65)]"
                        : "border-accent bg-bg",
                    )}
                  />
                  <StepCard
                    step={s}
                    Icon={Icon}
                    active={isActive}
                    onHoverStart={() => setHovered(i)}
                    onHoverEnd={() => setHovered(null)}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  Icon,
  active,
  onHoverStart,
  onHoverEnd,
}: {
  step: (typeof processSteps)[number];
  Icon: any;
  active?: boolean;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
}) {
  return (
    <article
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={cn(
        "group/card relative flex flex-col rounded-2xl border bg-bg-card p-6 md:p-7",
        "transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out",
        "motion-safe:hover:-translate-y-1",
        active
          ? "border-accent/55 bg-bg-elev shadow-[0_0_0_1px_rgba(59,130,246,0.14)_inset,0_18px_50px_-22px_rgba(59,130,246,0.50)]"
          : "border-line hover:border-accent/55 hover:bg-bg-elev hover:shadow-[0_0_0_1px_rgba(59,130,246,0.14)_inset,0_18px_50px_-22px_rgba(59,130,246,0.50)]",
      )}
    >
      <div className="mb-6 flex items-start justify-between">
        <span className="font-mono text-[24px] font-medium leading-none text-accent-bright">
          {step.num}
        </span>
        <span
          className={cn(
            "transition-colors duration-300",
            active ? "text-accent-bright" : "text-ink-3 group-hover/card:text-accent-bright",
          )}
        >
          <Icon size={20} strokeWidth={1.7} />
        </span>
      </div>

      <h3 className="mb-3 text-[17px] font-semibold tracking-tighter2 text-ink transition-transform duration-300 motion-safe:group-hover/card:-translate-y-0.5">
        {step.title}
      </h3>

      <span
        aria-hidden
        className={cn(
          "mb-4 block h-px origin-left bg-accent-bright transition-[width] duration-500 ease-out",
          active ? "w-14" : "w-9 motion-safe:group-hover/card:w-14",
        )}
      />

      <p className="mb-5 text-[13.5px] leading-relaxed text-ink-2 transition-colors duration-300 group-hover/card:text-ink">
        {step.desc}
      </p>

      <ul className="mt-auto space-y-1.5 border-t border-line pt-5 text-[12.5px] text-ink-3">
        {step.activities.map((a) => (
          <li key={a} className="flex items-center gap-2">
            <span className="h-[3px] w-[3px] rounded-full bg-accent" />
            {a}
          </li>
        ))}
      </ul>
    </article>
  );
}
