"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { services, totalCapabilities } from "@/lib/data";
import { cn } from "@/lib/cn";

/**
 * Services mega-menu trigger + dropdown.
 *
 * Behavior:
 *  - Click "Services" to open. Click again, or outside, or Esc, to close.
 *  - On md+: dropdown panel anchored under the nav.
 *  - On <md: full-screen sheet from the right.
 *  - Cards inside link to /services/<slug>.
 */
export function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(services[0].id);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  // Click outside to close (only when open)
  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  // Esc to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Lock body scroll while open (especially relevant for the mobile sheet)
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  const active = services.find((s) => s.id === activeId) ?? services[0];

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        className={cn(
          "flex items-center gap-1.5 text-[14px] transition-colors",
          open ? "text-ink" : "text-ink-2 hover:text-ink",
        )}
      >
        Services
        <ChevronDown
          size={14}
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop — subtle dim, click-through to close handled by outside-click effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-hidden
              className="fixed inset-x-0 top-16 z-40 bg-bg/60 backdrop-blur-sm"
              style={{ height: "calc(100vh - 64px)" }}
            />

            {/* Desktop panel — anchored under nav */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Services menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.2, 0.65, 0.3, 0.9] }}
              className={cn(
                "fixed left-0 right-0 top-16 z-50",
                "hidden md:block",
              )}
            >
              <div className="container-x">
                <div className="mt-3 grid grid-cols-[300px_1fr] gap-0 overflow-hidden rounded-2xl border border-line bg-bg-card shadow-[0_24px_80px_-20px_rgba(0,0,0,0.6)]">
                  <Sidebar
                    activeId={activeId}
                    onHover={setActiveId}
                    onClose={() => setOpen(false)}
                  />
                  <Panel service={active} onClose={() => setOpen(false)} />
                </div>
              </div>
            </motion.div>

            {/* Mobile sheet — full-screen slide-in */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Services menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.2, 0.65, 0.3, 0.9] }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col bg-bg-card md:hidden"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <span className="font-mono text-[12px] uppercase tracking-wider3 text-ink-3">
                  Services
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close services menu"
                  className="-m-2 p-2 text-ink-2 transition-colors hover:text-ink"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4">
                <ul className="divide-y divide-line">
                  {services.map((s) => {
                    const Icon = s.icon;
                    return (
                      <li key={s.id}>
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={() => setOpen(false)}
                          className="group flex items-start gap-4 py-4 transition-colors"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent/[0.10] text-accent-bright">
                            <Icon size={16} strokeWidth={1.9} />
                          </span>
                          <span className="flex-1">
                            <span className="block text-[15px] font-semibold tracking-tightish text-ink group-hover:text-accent-bright">
                              {s.title}
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-[1.45] text-ink-3">
                              {s.shortTitle}
                            </span>
                          </span>
                          <ArrowRight
                            size={15}
                            className="mt-2 text-ink-3 transition-transform group-hover:translate-x-0.5"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div
                  className="mt-6 rounded-xl border p-5"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(59,130,246,0.10), rgba(59,130,246,0.03))",
                    borderColor: "rgba(59,130,246,0.18)",
                  }}
                >
                  <div className="mb-1.5 text-[15px] font-semibold text-ink">
                    All services
                  </div>
                  <div className="mb-3.5 text-[13px] leading-[1.5] text-ink-2">
                    {totalCapabilities} capabilities across {services.length} operational
                    pillars.
                  </div>
                  <Link
                    href="/services"
                    onClick={() => setOpen(false)}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-bright hover:text-white"
                  >
                    Explore all services
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───────── Sidebar (desktop) ───────── */
function Sidebar({
  activeId,
  onHover,
  onClose,
}: {
  activeId: string;
  onHover: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <aside className="flex flex-col gap-1 border-r border-line bg-bg-elev/40 p-4">
      <div className="px-3 pb-3 pt-2 font-mono text-[11px] font-medium uppercase tracking-wider3 text-ink-3">
        Pillars
      </div>
      {services.map((s) => {
        const isActive = s.id === activeId;
        return (
          <button
            key={s.id}
            type="button"
            onMouseEnter={() => onHover(s.id)}
            onFocus={() => onHover(s.id)}
            className={cn(
              "group flex items-start justify-between gap-3 rounded-[10px] border px-4 py-3 text-left transition-all duration-200",
              isActive
                ? "border-line-bright bg-bg-card shadow-[0_0_0_1px_rgba(59,130,246,0.06)_inset]"
                : "border-transparent bg-transparent hover:bg-bg-card/60",
            )}
          >
            <span className="block">
              <span
                className={cn(
                  "mb-0.5 block text-[14px] font-semibold tracking-tightish",
                  isActive ? "text-accent-bright" : "text-ink",
                )}
              >
                {s.title}
              </span>
              <span className="block text-[12px] leading-[1.4] text-ink-3">
                {s.shortTitle}
              </span>
            </span>
            <ArrowRight
              size={13}
              className={cn(
                "mt-1 transition-opacity",
                isActive ? "text-accent-bright opacity-100" : "text-ink-3 opacity-0",
              )}
            />
          </button>
        );
      })}

      <div
        className="mt-4 rounded-xl border p-4"
        style={{
          background:
            "linear-gradient(180deg, rgba(59,130,246,0.10), rgba(59,130,246,0.03))",
          borderColor: "rgba(59,130,246,0.18)",
        }}
      >
        <div className="mb-1 text-[13px] font-semibold text-ink">All services</div>
        <div className="mb-3 text-[12px] leading-[1.45] text-ink-2">
          {totalCapabilities} capabilities · {services.length} pillars
        </div>
        <Link
          href="/services"
          onClick={onClose}
          className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-accent-bright hover:text-white"
        >
          Explore all
          <ArrowRight
            size={12}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </aside>
  );
}

/* ───────── Right panel (desktop) ───────── */
function Panel({
  service,
  onClose,
}: {
  service: (typeof services)[number];
  onClose: () => void;
}) {
  return (
    <div className="p-7 md:p-8">
      <div className="mb-4 flex items-start justify-between border-b border-line pb-5">
        <div>
          <div className="section-label">{service.shortTitle}</div>
          <h3 className="mt-3 max-w-[640px] text-[22px] font-semibold leading-[1.25] tracking-tighter2 text-ink">
            {service.positioning}
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[12px] text-ink-3 sm:inline">
            {service.capabilities.length} capabilities
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="-m-2 p-2 text-ink-3 transition-colors hover:text-ink"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-3">
        {service.capabilities.map((c) => (
          <Link
            key={c.name}
            href={`/services/${service.slug}`}
            onClick={onClose}
            className="group flex items-start gap-3 rounded-md p-2.5 transition-colors hover:bg-bg-elev"
          >
            <span className="mt-1 h-[3px] w-[3px] shrink-0 rounded-full bg-accent" />
            <span>
              <span className="block text-[14px] font-medium text-ink group-hover:text-accent-bright">
                {c.name}
              </span>
              <span className="mt-0.5 block text-[12.5px] leading-[1.45] text-ink-3">
                {c.desc}
              </span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
        <span className="text-[12.5px] text-ink-3">{service.forWho}</span>
        <Link
          href={`/services/${service.slug}`}
          onClick={onClose}
          className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-bright hover:text-white"
        >
          Open {service.title}
          <ArrowRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
}
