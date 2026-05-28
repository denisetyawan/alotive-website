"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { TechBackground } from "./ui/tech-background";
import { WorkflowFlow } from "./workflow-flow";
import { services, totalCapabilities } from "@/lib/data";

export function ServicesTeaser() {
  const [activeId, setActiveId] = useState(services[0].id);
  const active = services.find((s) => s.id === activeId) ?? services[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-line py-24 md:py-28"
    >
      <TechBackground variant="right-glow" />

      <div className="container-x relative">
        <SectionHeading
          label="What we do"
          title="Six operational layers that run modern businesses."
          lede={`${services.length} categories, ${totalCapabilities} deployable capabilities. Hover a layer to preview how it runs operationally.`}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_0.92fr] lg:gap-8">
          {/* LEFT — 2-column card grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {services.map((s, i) => {
              const Icon = s.icon;
              const isActive = s.id === activeId;
              return (
                <motion.button
                  key={s.id}
                  type="button"
                  onMouseEnter={() => setActiveId(s.id)}
                  onFocus={() => setActiveId(s.id)}
                  onClick={() => setActiveId(s.id)}
                  aria-pressed={isActive}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: (i % 2) * 0.06,
                    ease: [0.2, 0.65, 0.3, 0.9],
                  }}
                  className={[
                    "group/card relative flex flex-col rounded-2xl border bg-bg-card p-6 text-left",
                    "transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out",
                    "motion-safe:hover:-translate-y-0.5 focus-visible:outline-none",
                    isActive
                      ? "border-accent/55 bg-bg-elev shadow-[0_0_0_1px_rgba(59,130,246,0.14)_inset,0_18px_50px_-22px_rgba(59,130,246,0.50)]"
                      : "border-line hover:border-line-bright",
                  ].join(" ")}
                >
                  <div className="mb-5 flex items-start justify-between">
                    <span className="font-mono text-[22px] font-medium leading-none text-accent-bright">
                      {s.number}
                    </span>
                    <span
                      className={
                        isActive ? "text-accent-bright" : "text-ink-3 transition-colors duration-300"
                      }
                    >
                      <Icon size={20} strokeWidth={1.7} />
                    </span>
                  </div>
                  <h3 className="mb-1.5 text-[15.5px] font-semibold tracking-tightish text-ink">
                    {s.title}
                  </h3>
                  <p className="text-[12.5px] leading-[1.5] text-ink-3">{s.shortTitle}</p>
                </motion.button>
              );
            })}
          </div>

          {/* RIGHT — workflow preview (sticky on desktop) */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-bg-card p-7 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.2, 0.65, 0.3, 0.9] }}
                >
                  <div className="mb-6 flex items-start gap-4 border-b border-line pb-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/[0.10] text-accent-bright">
                      <ActiveIcon size={20} strokeWidth={1.75} />
                    </span>
                    <div>
                      <div className="mb-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                        {active.number} · Workflow
                      </div>
                      <h3 className="text-[17px] font-semibold tracking-tighter2 text-ink">
                        {active.title}
                      </h3>
                    </div>
                  </div>

                  <WorkflowFlow steps={active.workflow} />

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                    <span className="text-[12.5px] text-ink-3">{active.forWho}</span>
                    <Link
                      href={`/services/${active.slug}`}
                      className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-accent-bright hover:text-white"
                    >
                      Open service
                      <ArrowRight
                        size={13}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="max-w-[520px] text-[14px] text-ink-3">
            Each engagement combines 3–5 capabilities into one integrated operational system.
          </p>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-[14px] font-medium text-accent-bright hover:text-white"
          >
            Explore all services
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
