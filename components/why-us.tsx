"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { TechBackground } from "./ui/tech-background";
import { differentiators } from "@/lib/data";

export function WhyUs() {
  return (
    <section
      id="why"
      className="relative overflow-hidden border-t border-line py-24 md:py-32"
    >
      <TechBackground variant="right-glow" />

      <div className="container-x relative">
        <SectionHeading
          label="Our operating principles"
          title="Built like an infrastructure firm, not an agency."
          lede="We approach every engagement as systems work. Long-horizon architecture, measured outcomes, durable partnerships."
          size="hero"
        />

        <div className="spotlight-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((d, i) => {
            const Icon = d.icon;
            return (
              <motion.article
                key={d.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.2, 0.65, 0.3, 0.9] }}
                className="
                  spotlight-card group/card relative flex flex-col
                  rounded-2xl border border-line bg-bg-card
                  p-7 md:p-8
                  transition-[background-color,border-color,box-shadow,transform]
                  duration-300 ease-out
                  hover:border-accent/55 hover:bg-bg-elev
                  hover:shadow-[0_0_0_1px_rgba(59,130,246,0.14)_inset,0_20px_60px_-22px_rgba(59,130,246,0.55)]
                  motion-safe:hover:-translate-y-1
                  focus-within:border-accent/55 focus-within:bg-bg-elev
                  focus-within:shadow-[0_0_0_1px_rgba(59,130,246,0.14)_inset,0_20px_60px_-22px_rgba(59,130,246,0.55)]
                "
              >
                <CardHead number={`0${i + 1}`} Icon={Icon} />
                <CardTitle>{d.title}</CardTitle>
                <CardUnderline />
                <p
                  className="
                    flex-1 text-[14px] leading-relaxed text-ink-2
                    transition-colors duration-300
                    group-hover/card:text-ink group-focus-within/card:text-ink
                  "
                >
                  {d.desc}
                </p>
                <CardCtaSwap href="/#contact" label={`Discuss ${d.title}`} hoverLabel="Discuss this approach" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───── Local helpers (kept in this file for now; can be extracted if reused elsewhere) ───── */

function CardHead({ number, Icon }: { number: string; Icon: any }) {
  return (
    <div className="mb-7 flex items-start justify-between">
      <span className="font-mono text-[26px] font-medium leading-none text-accent-bright">
        {number}
      </span>
      <span
        className="
          text-ink-3 transition-colors duration-300
          group-hover/card:text-accent-bright
          group-focus-within/card:text-accent-bright
        "
      >
        <Icon size={22} strokeWidth={1.6} />
      </span>
    </div>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="
        mb-3 text-[18px] font-semibold tracking-tighter2 text-ink
        transition-transform duration-300 ease-out
        motion-safe:group-hover/card:-translate-y-0.5
        motion-safe:group-focus-within/card:-translate-y-0.5
      "
    >
      {children}
    </h3>
  );
}

function CardUnderline() {
  return (
    <span
      aria-hidden
      className="
        mb-5 block h-px w-9 origin-left bg-accent-bright
        transition-[width] duration-500 ease-out
        motion-safe:group-hover/card:w-14
        motion-safe:group-focus-within/card:w-14
      "
    />
  );
}

function CardCtaSwap({
  href,
  label,
  hoverLabel,
}: {
  href: string;
  label: string;
  hoverLabel: string;
}) {
  return (
    <Link href={href} aria-label={label} className="group/cta relative mt-7 block h-9">
      {/* Default: circle arrow */}
      <span
        aria-hidden
        className="
          absolute left-0 top-0 inline-flex h-9 w-9 items-center justify-center
          rounded-full border border-line-bright text-ink-2
          transition-[opacity,transform,border-color,color] duration-300 ease-out
          group-hover/card:opacity-0 group-focus-within/card:opacity-0
          motion-safe:group-hover/card:-translate-x-2
          motion-safe:group-focus-within/card:-translate-x-2
        "
      >
        <ArrowRight size={14} />
      </span>
      {/* Hover: text CTA */}
      <span
        aria-hidden
        className="
          absolute left-0 top-0 inline-flex h-9 items-center gap-1.5
          whitespace-nowrap text-[13px] font-medium text-accent-bright
          opacity-0 transition-[opacity,transform,color] duration-300 ease-out
          group-hover/card:opacity-100 group-focus-within/card:opacity-100
          motion-safe:translate-x-2
          motion-safe:group-hover/card:translate-x-0
          motion-safe:group-focus-within/card:translate-x-0
          group-hover/cta:text-white
        "
      >
        {hoverLabel}
        <ArrowRight size={13} />
      </span>
    </Link>
  );
}
