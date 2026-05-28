"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroGraph } from "./hero-graph";
import { useCountUp } from "@/lib/use-count-up";

type Stat = {
  prefix?: string;   // before the number (e.g. "+", "$")
  value: number;     // the animated number
  decimals?: number;
  suffix?: string;   // right after the number, same color as the number
  tail?: string;     // after the suffix, always accent-colored
  accent?: boolean;  // if true, prefix+number+suffix render in accent (else ink)
  label: string;
};

const stats: Stat[] = [
  { prefix: "+", value: 312, suffix: "%", accent: true, label: "Avg throughput gain" },
  { prefix: "$", value: 48,  suffix: "K", tail: "/mo",   label: "Reclaimed per client" },
  {              value: 20,  suffix: "+", tail: " hrs",  label: "Weekly ops time saved" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] } },
};

export function Hero() {
  return (
    <header className="relative overflow-hidden pb-24 pt-20 md:pb-28 md:pt-28">
      {/* Soft spotlight */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -z-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(59,130,246,0.08), transparent 60%)",
        }}
      />

      <div className="container-x relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* LEFT — copy */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="eyebrow mb-8">
              <span className="eyebrow-dot" />
              AI Operational Infrastructure
            </motion.div>

            <motion.h1
              variants={item}
              className="max-w-[680px] text-[clamp(36px,5.4vw,60px)] font-semibold leading-[1.04] tracking-tighter3 text-ink"
            >
              The operational infrastructure{" "}
              <span className="text-ink-2">that turns AI into measurable revenue.</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-[560px] text-[18px] leading-[1.55] text-ink-2"
            >
              Alotive designs and deploys the AI systems modern operations run on — eliminating
              manual drag and converting capability into compounding ROI.
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn-primary group">
                <span>Book a discovery call</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#services" className="btn-ghost">
                View services
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-14 grid max-w-[640px] grid-cols-1 gap-y-6 border-t border-line pt-8 sm:grid-cols-3 sm:gap-y-0"
            >
              {stats.map((s, i) => (
                <HeroStat key={s.label} stat={s} delay={400 + i * 120} />
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — infrastructure graph (hidden on small screens) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.65, 0.3, 0.9] }}
            className="hidden lg:block"
          >
            <HeroGraph />
          </motion.div>
        </div>
      </div>
    </header>
  );
}

function HeroStat({ stat, delay }: { stat: Stat; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  // Re-triggers each time the stats re-enter view (once: false is the default).
  const inView = useInView(ref, { margin: "-12% 0px -12% 0px" });
  const display = useCountUp(stat.value, stat.decimals ?? 0, 1300, delay, inView);
  return (
    <div ref={ref} className="pr-6">
      <div className="mb-1 font-mono text-[30px] font-medium tracking-tighter2">
        <span className={stat.accent ? "text-accent" : "text-ink"}>
          {stat.prefix}
          {display}
          {stat.suffix}
        </span>
        {stat.tail && <span className="text-accent">{stat.tail}</span>}
      </div>
      <div className="text-[12px] uppercase tracking-wider3 text-ink-3">{stat.label}</div>
    </div>
  );
}
