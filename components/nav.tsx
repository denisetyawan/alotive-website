"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ServicesMenu } from "./services-menu";

// Root-relative anchors so they work from both `/` and `/services/*`
const links = [
  { href: "/#how",     label: "How we work" },
  { href: "/#proof",   label: "Proof" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Alotive — home">
          <img
            src="/logo/alotive-new.png"
            alt="Alotive"
            className="h-14 w-auto md:h-16"
          />
        </Link>

        <div className="flex items-center gap-5 md:gap-8">
          <ServicesMenu />
          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[14px] text-ink-2 transition-colors hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <Link href="/#contact" className="btn-primary group">
          <span>Book Discovery</span>
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </nav>
  );
}
