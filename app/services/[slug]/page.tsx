import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/contact";
import { services, getServiceBySlug } from "@/lib/data";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Service — Alotive" };
  return {
    title: `${service.title} — Alotive`,
    description: service.extended,
  };
}

export default function ServiceDetailPage({ params }: { params: Params }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const Icon = service.icon;
  const otherServices = services.filter((s) => s.id !== service.id);

  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pb-20 pt-20 md:pb-24 md:pt-28">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 -z-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle at center, rgba(59,130,246,0.07), transparent 60%)",
            }}
          />

          <div className="container-x relative">
            {/* Breadcrumb */}
            <div className="mb-6 flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider2 text-ink-3">
              <Link href="/" className="hover:text-ink">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-ink">Services</Link>
              <span>/</span>
              <span className="text-ink">{service.shortTitle}</span>
            </div>

            <div className="flex items-start gap-5">
              <span className="mt-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/[0.10] text-accent-bright">
                <Icon size={26} strokeWidth={1.75} />
              </span>
              <div>
                <div className="mb-3 font-mono text-[11px] uppercase tracking-wider3 text-accent">
                  Service · {service.number}
                </div>
                <h1 className="max-w-[920px] text-[clamp(32px,5.5vw,56px)] font-semibold leading-[1.05] tracking-tighter3 text-ink">
                  {service.title}
                </h1>
                <p className="mt-5 max-w-[760px] text-[20px] leading-[1.45] text-ink">
                  {service.positioning}
                </p>
                <p className="mt-5 max-w-[760px] text-[16px] leading-[1.6] text-ink-2">
                  {service.extended}
                </p>
              </div>
            </div>

            {/* Mini info strip */}
            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
              <InfoBlock label="For" value={service.forWho} />
              <InfoBlock label="Outcome" value={service.metric} />
              <InfoBlock
                label="Capabilities"
                value={`${service.capabilities.length} deployable`}
              />
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="border-t border-line py-20 md:py-24">
          <div className="container-x">
            <div className="mb-12">
              <div className="section-label mb-4">What's inside</div>
              <h2 className="max-w-[640px] text-[clamp(26px,3.8vw,40px)] font-semibold leading-[1.1] tracking-tighter2 text-ink">
                Capabilities we deploy in this layer.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {service.capabilities.map((c, i) => (
                <div
                  key={c.name}
                  className="flex items-start gap-4 rounded-xl border border-line bg-bg-card p-6"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-bg-elev font-mono text-[11px] text-accent-bright">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="mb-1.5 text-[16px] font-semibold tracking-tightish text-ink">
                      {c.name}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-ink-2">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section className="border-t border-line py-20 md:py-24">
          <div className="container-x">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.2fr]">
              <div>
                <div className="section-label mb-4">Outcomes</div>
                <h2 className="text-[clamp(26px,3.8vw,40px)] font-semibold leading-[1.1] tracking-tighter2 text-ink">
                  What this layer produces.
                </h2>
                <p className="mt-5 max-w-[420px] text-[15px] leading-[1.6] text-ink-2">
                  Every engagement is anchored to measurable business outcomes — not feature
                  checklists.
                </p>
              </div>
              <ul className="space-y-4">
                {service.outcomes.map((o) => (
                  <li
                    key={o}
                    className="flex items-start gap-4 rounded-xl border border-line bg-bg-card p-5"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent-bright">
                      <Check size={13} strokeWidth={2.4} />
                    </span>
                    <span className="text-[15px] leading-[1.5] text-ink">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Related services */}
        <section className="border-t border-line py-20 md:py-24">
          <div className="container-x">
            <div className="mb-12 flex items-end justify-between gap-6">
              <div>
                <div className="section-label mb-4">Other services</div>
                <h2 className="text-[clamp(24px,3.4vw,36px)] font-semibold leading-[1.1] tracking-tighter2 text-ink">
                  The rest of the operational stack.
                </h2>
              </div>
              <Link
                href="/services"
                className="group hidden items-center gap-1.5 text-[14px] font-medium text-accent-bright hover:text-white sm:inline-flex"
              >
                All services
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((s) => {
                const OtherIcon = s.icon;
                return (
                  <Link
                    key={s.id}
                    href={`/services/${s.slug}`}
                    className="group flex flex-col rounded-xl border border-line bg-bg-card p-6 transition-all hover:border-line-bright hover:bg-bg-elev"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/[0.10] text-accent-bright">
                        <OtherIcon size={16} strokeWidth={1.85} />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                        {s.number}
                      </span>
                    </div>
                    <h3 className="mb-2 text-[15px] font-semibold tracking-tightish text-ink group-hover:text-accent-bright">
                      {s.title}
                    </h3>
                    <p className="mb-5 flex-1 text-[13px] leading-[1.5] text-ink-2">
                      {s.shortTitle}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-accent-bright">
                      Open
                      <ArrowRight
                        size={11}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-10">
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 text-[13px] text-ink-2 hover:text-ink"
              >
                <ArrowLeft
                  size={13}
                  className="transition-transform group-hover:-translate-x-0.5"
                />
                Back to all services
              </Link>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-bg-card p-6">
      <div className="mb-2 font-mono text-[11px] uppercase tracking-wider3 text-ink-3">
        {label}
      </div>
      <div className="text-[14px] leading-[1.5] text-ink">{value}</div>
    </div>
  );
}
