import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/contact";
import { services, totalCapabilities } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services — Alotive",
  description:
    "Six operational service categories — automation, communication, knowledge, web & app, integration, intelligence — engineered as a connected AI operational stack.",
};

export default function ServicesIndexPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pb-20 pt-20 md:pb-24 md:pt-28">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 -z-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle at center, rgba(59,130,246,0.06), transparent 60%)",
            }}
          />
          <div className="container-x relative">
            <div className="mb-6 flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider2 text-ink-3">
              <Link href="/" className="hover:text-ink">Home</Link>
              <span>/</span>
              <span className="text-ink">Services</span>
            </div>
            <h1 className="max-w-[860px] text-[clamp(34px,6vw,60px)] font-semibold leading-[1.05] tracking-tighter3 text-ink">
              The operational stack,{" "}
              <span className="text-ink-2">layer by layer.</span>
            </h1>
            <p className="mt-6 max-w-[640px] text-[18px] leading-[1.55] text-ink-2">
              {services.length} service categories. {totalCapabilities} deployable capabilities.
              Each engineered to integrate with the next — so your operations run as one system,
              not six.
            </p>
          </div>
        </section>

        {/* Services grid */}
        <section className="border-t border-line py-20 md:py-24">
          <div className="container-x">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.id}
                    href={`/services/${s.slug}`}
                    className="group flex flex-col bg-bg-card p-8 transition-colors hover:bg-bg-elev md:p-10"
                  >
                    <div className="mb-7 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/[0.10] text-accent-bright">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                        {s.number}
                      </span>
                    </div>
                    <h2 className="mb-3 text-[22px] font-semibold tracking-tighter2 text-ink group-hover:text-accent-bright">
                      {s.title}
                    </h2>
                    <p className="mb-6 text-[15px] leading-relaxed text-ink-2">
                      {s.positioning}
                    </p>
                    <ul className="mb-7 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {s.capabilities.slice(0, 6).map((c) => (
                        <li
                          key={c.name}
                          className="flex items-center gap-2 text-[13px] text-ink-2"
                        >
                          <span className="h-[3px] w-[3px] rounded-full bg-accent" />
                          {c.name}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
                      <span className="font-mono text-[12px] text-ink-3">
                        {s.capabilities.length} capabilities
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-bright">
                        Open service
                        <ArrowRight
                          size={13}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
