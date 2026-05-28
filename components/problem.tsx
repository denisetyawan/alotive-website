"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";
import { TechBackground } from "./ui/tech-background";
import { problems } from "@/lib/data";

export function Problem() {
  return (
    <section
      id="problem"
      className="relative overflow-hidden border-t border-line py-24 md:py-28"
    >
      <TechBackground variant="left-glow" />

      <div className="container-x relative">
        <SectionHeading
          label="The Problem"
          title="The hidden cost of operational drag."
          lede="Manual processes, disconnected systems, and unscalable operations don't show up as a line item — but they tax every quarter."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {problems.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.2, 0.65, 0.3, 0.9],
                }}
                className="
                  group/card relative flex flex-col
                  rounded-2xl border border-line bg-bg-card
                  p-7 md:p-9
                  transition-[background-color,border-color,box-shadow,transform]
                  duration-300 ease-out
                  hover:border-accent/40 hover:bg-bg-elev
                  hover:shadow-[0_0_0_1px_rgba(59,130,246,0.10)_inset,0_18px_50px_-22px_rgba(59,130,246,0.40)]
                  motion-safe:hover:-translate-y-0.5
                "
              >
                {/* Big number + icon */}
                <div className="mb-7 flex items-start justify-between">
                  <span className="font-mono text-[26px] font-medium leading-none text-accent-bright">
                    {`0${i + 1}`}
                  </span>
                  <span
                    className="
                      text-ink-3 transition-colors duration-300
                      group-hover/card:text-accent-bright
                    "
                  >
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="
                    mb-3 text-[18px] font-semibold tracking-tighter2 text-ink
                    transition-transform duration-300 ease-out
                    motion-safe:group-hover/card:-translate-y-0.5
                  "
                >
                  {p.title}
                </h3>

                {/* Accent underline */}
                <span
                  aria-hidden
                  className="
                    mb-5 block h-px w-9 origin-left bg-accent-bright
                    transition-[width] duration-500 ease-out
                    motion-safe:group-hover/card:w-14
                  "
                />

                {/* Description */}
                <p
                  className="
                    text-[14.5px] leading-relaxed text-ink-2
                    transition-colors duration-300
                    group-hover/card:text-ink
                  "
                >
                  {p.desc}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
