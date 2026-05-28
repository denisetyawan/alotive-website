"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";

type FormState = {
  name: string;
  email: string;
  company: string;
  stage: string;
  brief: string;
};

const initial: FormState = {
  name: "",
  email: "",
  company: "",
  stage: "Exploring",
  brief: "",
};

const stages = [
  "Exploring",
  "Scoping a project",
  "Active RFP",
  "Replacing existing systems",
];

// Formspree form ID — set NEXT_PUBLIC_FORMSPREE_ID in your environment (.env.local).
// Create a free form at https://formspree.io and paste the ID (the part after /f/).
// If unset, the form falls back to logging in the console so local dev still works.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "";

export function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // No endpoint configured yet — keep working locally by logging.
    if (!FORMSPREE_ID) {
      console.log("Contact submission (set NEXT_PUBLIC_FORMSPREE_ID to enable email):", form);
      setSubmitted(true);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="border-t border-line py-24 md:py-28">
      <div className="container-x">
        <SectionHeading
          label="Start the Conversation"
          title="Book a discovery call."
          lede="Tell us what you're trying to operationalize. We'll get back within one business day with a scoped next step."
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_460px]">
          {/* Side info */}
          <div className="flex flex-col gap-8">
            <div>
              <div className="mb-3 font-mono text-[11px] uppercase tracking-wider3 text-ink-3">
                Direct
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-accent-bright" />
                <a
                  href="mailto:alotive.id@gmail.com"
                  className="text-[16px] text-ink underline-offset-4 hover:underline"
                >
                  alotive.id@gmail.com
                </a>
              </div>
            </div>

            <div>
              <div className="mb-3 font-mono text-[11px] uppercase tracking-wider3 text-ink-3">
                Studio
              </div>
              <div className="flex items-center gap-3 text-[15px] text-ink-2">
                <MapPin size={16} className="text-ink-3" />
                Jakarta &middot; Singapore
              </div>
            </div>

            <div className="mt-2 max-w-[360px] text-[14px] leading-relaxed text-ink-3">
              We work with operations teams at growth-stage businesses across Southeast Asia.
              Engagements typically begin with a two-week operational audit.
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-line bg-bg-card p-8"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent-bright">
                  <Check size={22} strokeWidth={2.2} />
                </div>
                <h3 className="mb-2 text-[18px] font-semibold text-ink">Brief received.</h3>
                <p className="max-w-[320px] text-[14px] text-ink-2">
                  We'll review and follow up within one business day with a scoped next step.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Your name">
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Alex Rivera"
                      className="input"
                    />
                  </Field>
                  <Field label="Email">
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="you@company.com"
                      className="input"
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Company">
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => update("company", e.target.value)}
                      placeholder="Acme Holdings"
                      className="input"
                    />
                  </Field>
                  <Field label="Stage">
                    <select
                      value={form.stage}
                      onChange={(e) => update("stage", e.target.value)}
                      className="input cursor-pointer"
                    >
                      {stages.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Operational brief">
                  <textarea
                    rows={5}
                    value={form.brief}
                    onChange={(e) => update("brief", e.target.value)}
                    placeholder="A few sentences on what you're trying to automate or operationalize."
                    className="input resize-none"
                  />
                </Field>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-primary group !px-5 !py-3 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{status === "submitting" ? "Sending…" : "Send brief"}</span>
                  {status !== "submitting" && (
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  )}
                </button>

                {status === "error" && (
                  <p className="text-[13px] leading-relaxed text-red-400">
                    Something went wrong sending your brief. Please email us directly at{" "}
                    <a href="mailto:alotive.id@gmail.com" className="underline underline-offset-2">
                      alotive.id@gmail.com
                    </a>
                    .
                  </p>
                )}

                <style jsx>{`
                  .input {
                    width: 100%;
                    background: transparent;
                    border: 1px solid var(--line, #26262b);
                    border-radius: 8px;
                    padding: 11px 14px;
                    font-size: 14px;
                    color: #f4f4f5;
                    font-family: inherit;
                    transition: border-color 0.15s ease, background 0.15s ease;
                    outline: none;
                    /* Render native control chrome (dropdown popup, arrow) in dark mode */
                    color-scheme: dark;
                  }
                  .input::placeholder {
                    color: #6e6e76;
                  }
                  .input:focus {
                    border-color: #3b82f6;
                    background: rgba(59, 130, 246, 0.03);
                  }
                  /* Explicit fallback for the dropdown option list */
                  .input option {
                    background-color: #141417;
                    color: #f4f4f5;
                  }
                `}</style>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-ink-3">
        {label}
      </span>
      {children}
    </label>
  );
}
