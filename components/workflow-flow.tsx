"use client";

import { Fragment } from "react";

/**
 * Vertical workflow flow: a sequence of steps connected by arrows, with a
 * subtle "active step" wave animating top→bottom. Pure CSS animation.
 */
export function WorkflowFlow({ steps }: { steps: string[] }) {
  return (
    <ol className="workflow-flow flex flex-col gap-0" aria-label="Operational workflow">
      {steps.map((step, i) => (
        <Fragment key={`${step}-${i}`}>
          <li
            className="workflow-step group/step relative flex items-center gap-3.5 rounded-lg border border-line bg-bg-elev px-4 py-3"
            style={{ animationDelay: `${i * 0.6}s` }}
          >
            <span className="workflow-step-num flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-line-bright font-mono text-[11px] text-ink-3">
              {i + 1}
            </span>
            <span className="text-[13.5px] leading-snug text-ink-2">{step}</span>
          </li>
          {i < steps.length - 1 && (
            <div className="flex h-5 items-center justify-start pl-[26px]" aria-hidden>
              <span className="workflow-connector block h-full w-px bg-line" />
            </div>
          )}
        </Fragment>
      ))}
    </ol>
  );
}
