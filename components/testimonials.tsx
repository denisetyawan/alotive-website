"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { LogoMarquee } from "./ui/logo-marquee";
import { testimonials, clientLogos } from "@/lib/data";

export function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-line py-24 md:py-28">
      <div className="container-x">
        <SectionHeading
          label="Trusted By"
          title="Operations teams that ship measurable outcomes."
        />

        {/* Client logo marquee */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 border-y border-line py-10"
        >
          <LogoMarquee logos={clientLogos} speed={32} />
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col rounded-xl border border-line bg-bg-card p-8"
            >
              <Quote size={18} className="mb-5 text-accent-bright" strokeWidth={2} />
              <blockquote className="mb-6 flex-1 text-[16px] leading-[1.5] text-ink">
                "{t.quote}"
              </blockquote>
              <figcaption className="border-t border-line pt-5">
                <div className="text-[14px] font-semibold text-ink">{t.name}</div>
                <div className="mt-0.5 text-[13px] text-ink-3">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
