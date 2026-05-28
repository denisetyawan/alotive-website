"use client";

type Variant = "right-glow" | "left-glow" | "center-glow";

type Props = {
  variant?: Variant;
  /** Tone down the grid for very content-heavy sections. */
  gridOpacity?: number;
};

/**
 * Decorative blueprint background — CSS-gradient grid + crosshair "+" engineering
 * marks + a soft accent-blue glow. Used across editorial sections for visual
 * consistency. Different `variant`s shift the glow + crosshair positions so
 * adjacent sections feel related but not identical.
 */
export function TechBackground({ variant = "right-glow", gridOpacity = 0.35 }: Props) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <Glow variant={variant} />

      {/* Blueprint grid */}
      <div
        className="absolute inset-0"
        style={{
          opacity: gridOpacity,
          backgroundImage:
            "linear-gradient(rgba(38,38,43,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(38,38,43,0.55) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      />

      {/* Crosshair engineering marks — different layout per variant */}
      {variant === "right-glow" && (
        <>
          <Cross className="left-[5%] top-[12%] text-line-bright" />
          <Cross className="left-[50%] top-[16%] text-ink-3 opacity-50" />
          <Cross className="right-[3%] top-[8%] text-accent opacity-70" />
          <Cross className="right-[7%] top-[28%] text-line-bright" />
          <Cross className="left-[14%] bottom-[14%] text-ink-3 opacity-40" />
          <Cross className="right-[12%] bottom-[10%] text-line-bright opacity-70" />
        </>
      )}
      {variant === "left-glow" && (
        <>
          <Cross className="left-[4%] top-[8%] text-accent opacity-70" />
          <Cross className="left-[12%] top-[26%] text-line-bright" />
          <Cross className="left-[42%] top-[12%] text-line-bright opacity-60" />
          <Cross className="right-[6%] top-[18%] text-ink-3 opacity-40" />
          <Cross className="right-[20%] bottom-[16%] text-line-bright opacity-70" />
          <Cross className="left-[8%] bottom-[12%] text-ink-3 opacity-35" />
        </>
      )}
      {variant === "center-glow" && (
        <>
          <Cross className="left-[6%] top-[14%] text-line-bright" />
          <Cross className="right-[5%] top-[10%] text-line-bright" />
          <Cross className="left-[48%] top-[22%] text-accent opacity-60" />
          <Cross className="left-[20%] bottom-[18%] text-line-bright opacity-65" />
          <Cross className="right-[18%] bottom-[12%] text-ink-3 opacity-40" />
          <Cross className="right-[40%] top-[8%] text-ink-3 opacity-30" />
        </>
      )}
    </div>
  );
}

function Glow({ variant }: { variant: Variant }) {
  const common = "absolute h-[720px] w-[820px]";
  if (variant === "left-glow") {
    return (
      <div
        className={`${common} -left-40 -top-10`}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.09), transparent 60%)",
        }}
      />
    );
  }
  if (variant === "center-glow") {
    return (
      <div
        className={`${common} left-1/2 -top-20 -translate-x-1/2`}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.07), transparent 60%)",
        }}
      />
    );
  }
  // right-glow (default)
  return (
    <div
      className={`${common} -right-40 -top-10`}
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(59,130,246,0.09), transparent 60%)",
      }}
    />
  );
}

function Cross({ className = "" }: { className?: string }) {
  return (
    <span className={`absolute block h-3 w-3 ${className}`}>
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
    </span>
  );
}
