"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { TechBackground } from "./ui/tech-background";
import { proofTabs, type ProofMetric } from "@/lib/data";
import { useCountUp } from "@/lib/use-count-up";

export function Proof() {
  const [activeTab, setActiveTab] = useState(proofTabs[0].id);
  const active = proofTabs.find((t) => t.id === activeTab) ?? proofTabs[0];

  return (
    <section
      id="proof"
      className="relative overflow-hidden border-t border-line py-24 md:py-28"
    >
      <TechBackground variant="left-glow" />

      <div className="container-x relative">
        <SectionHeading
          label="Proof"
          title="Outcomes that compound across quarters."
          lede="We don't ship software — we ship engines that drive revenue. Here's what that looks like by capability area."
        />

        <div className="rounded-2xl border border-line bg-bg-card p-6 md:p-9">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Outcome categories"
            className="mb-9 inline-flex flex-wrap gap-1 rounded-xl border border-line bg-bg-elev p-1"
          >
            {proofTabs.map((t) => {
              const isActive = t.id === activeTab;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(t.id)}
                  className={[
                    "relative rounded-lg px-4 py-2 text-[13.5px] font-medium transition-colors duration-200",
                    isActive ? "text-ink" : "text-ink-3 hover:text-ink-2",
                  ].join(" ")}
                >
                  {isActive && (
                    <motion.span
                      layoutId="proof-tab-pill"
                      className="absolute inset-0 -z-0 rounded-lg border border-accent/40 bg-accent/[0.08]"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.2, 0.65, 0.3, 0.9] }}
            >
              <p className="mb-8 max-w-[620px] text-[15px] leading-[1.6] text-ink-2">
                {active.blurb}
              </p>

              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                {active.metrics.map((m, i) => (
                  <MetricCard key={`${active.id}-${i}`} metric={m} delay={i * 0.08} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <div className="mt-9 flex justify-start">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-accent-bright hover:text-white"
            >
              Discuss measurable outcomes
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({ metric, delay }: { metric: ProofMetric; delay: number }) {
  const display = useCountUp(metric.value, metric.decimals ?? 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.2, 0.65, 0.3, 0.9] }}
      className="bg-bg-card p-7"
    >
      <div className="mb-2 font-mono text-[40px] font-medium leading-none tracking-tighter2 text-ink">
        {metric.prefix && <span className="text-accent">{metric.prefix}</span>}
        <span>{display}</span>
        {metric.suffix && <span className="text-accent">{metric.suffix}</span>}
        {metric.unit && <span className="text-[22px] text-ink-2">{metric.unit}</span>}
      </div>
      <div className="text-[13px] leading-[1.45] text-ink-3">{metric.caption}</div>
    </motion.div>
  );
}

/** Animate a number from 0 → target whenever target changes. */
