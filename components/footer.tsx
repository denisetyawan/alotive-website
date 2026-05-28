import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line py-16">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Link href="/" className="flex items-center" aria-label="Alotive — home">
            <img src="/logo/alotive-new.png" alt="Alotive" className="h-10 w-auto" />
          </Link>

          <nav className="flex flex-wrap gap-6 text-[13px] text-ink-3">
            <a href="#" className="transition-colors hover:text-ink">LinkedIn</a>
            <a href="#" className="transition-colors hover:text-ink">X / Twitter</a>
            <a href="#" className="transition-colors hover:text-ink">Privacy</a>
            <a href="#" className="transition-colors hover:text-ink">Terms</a>
          </nav>

          <div className="text-[12px] text-ink-3">© 2026 Alotive. All rights reserved.</div>
        </div>

        <div className="mt-10 max-w-[640px] text-[12px] leading-relaxed text-ink-3">
          Alotive is an AI operational infrastructure firm. We design and deploy the systems
          modern operations run on — built for measurable ROI, not feature checklists.
        </div>
      </div>
    </footer>
  );
}
