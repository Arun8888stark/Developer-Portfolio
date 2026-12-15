"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { needs, budgets, timelines } from "@/content/contact";
import { buildLinks } from "@/lib/mailto";
import { Button } from "@/components/ui/Button";

type Step = 1 | 2 | 3;
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const titles: Record<Step, string> = {
  1: "What do you need?",
  2: "A few details",
  3: "Almost there",
};

const field =
  "mt-1.5 w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-fg placeholder:text-muted focus-visible:border-accent";
const labelCls = "block text-sm font-medium";
const link = "text-accent underline underline-offset-4";

export function ContactFlow({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<Step>(1);
  const [need, setNeed] = useState("");
  const [form, setForm] = useState({ name: "", email: "", budget: "", timeline: "", message: "" });
  const [error, setError] = useState("");
  const [links, setLinks] = useState<ReturnType<typeof buildLinks> | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step > 1) headingRef.current?.focus();
  }, [step]);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<Field>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const toDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!need) {
      setError("Please choose one option to continue.");
      return;
    }
    setError("");
    setStep(2);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please tell me your name.");
      return;
    }
    setError("");

    // Bots fill the hidden field. Pretend success, but open nothing.
    if (honeypotRef.current?.value) {
      setStep(3);
      return;
    }

    const needLabel = needs.find((n) => n.id === need)?.label ?? "General enquiry";
    const urls = buildLinks({ ...form, name: form.name.trim(), need: needLabel });
    setLinks(urls);
    setStep(3);
    window.location.href = urls.mailto;
  };

  return (
    <>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-fg"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className="pr-10">
        {step < 3 && (
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Step {step} of 2
          </p>
        )}
        <h2
          id="contact-title"
          ref={headingRef}
          tabIndex={-1}
          className="mt-2 font-display text-2xl font-bold outline-none sm:text-3xl"
        >
          {titles[step]}
        </h2>
      </div>

      {step === 1 && (
        <form onSubmit={toDetails} noValidate className="mt-6">
          <fieldset>
            <legend className="sr-only">What do you need?</legend>
            <div className="space-y-2">
              {needs.map((n) => (
                <label
                  key={n.id}
                  className="flex cursor-pointer items-center gap-3 rounded-md border border-line px-4 py-3 transition-colors has-[:checked]:border-accent has-[:checked]:bg-surface-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent"
                >
                  <input
                    type="radio"
                    name="need"
                    value={n.id}
                    checked={need === n.id}
                    onChange={() => {
                      setNeed(n.id);
                      setError("");
                    }}
                    className="size-4 accent-accent"
                  />
                  {n.label}
                </label>
              ))}
            </div>
          </fieldset>
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-400">
              {error}
            </p>
          )}
          <Button type="submit" className="mt-6 w-full sm:w-auto">
            Next →
          </Button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={submit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="c-name" className={labelCls}>
              Your name <span className="text-muted">(required)</span>
            </label>
            <input
              id="c-name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={update("name")}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "c-error" : undefined}
              className={field}
            />
          </div>

          <div>
            <label htmlFor="c-email" className={labelCls}>
              Your email <span className="text-muted">(optional)</span>
            </label>
            <input
              id="c-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={update("email")}
              className={field}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-budget" className={labelCls}>
                Budget <span className="text-muted">(optional)</span>
              </label>
              <select id="c-budget" value={form.budget} onChange={update("budget")} className={field}>
                <option value="">No preference</option>
                {budgets.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="c-timeline" className={labelCls}>
                Timeline <span className="text-muted">(optional)</span>
              </label>
              <select id="c-timeline" value={form.timeline} onChange={update("timeline")} className={field}>
                <option value="">No preference</option>
                {timelines.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="c-message" className={labelCls}>
              Message <span className="text-muted">(optional)</span>
            </label>
            <textarea
              id="c-message"
              rows={4}
              value={form.message}
              onChange={update("message")}
              className={field}
            />
          </div>

          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Leave this empty
              <input
                ref={honeypotRef}
                type="text"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>

          {error && (
            <p id="c-error" role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              variant="ghost"
              onClick={() => {
                setError("");
                setStep(1);
              }}
            >
              ← Back
            </Button>
            <Button type="submit">Open my email app</Button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="mt-4">
          <p className="text-muted">
            Your email app has opened with your message ready to go. Press send there and I’ll
            reply within one business day.
          </p>
          <p className="mt-6 text-sm font-medium">Email app didn’t open?</p>
          <ul className="mt-2 space-y-2 text-sm text-muted">
            {links && (
              <>
                <li>
                  <a href={links.mailto} className={link}>
                    Try the email app again
                  </a>
                </li>
                <li>
                  <a href={links.gmail} target="_blank" rel="noopener noreferrer" className={link}>
                    Open in Gmail ↗<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </>
            )}
            <li>
              Or write to{" "}
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </li>
          </ul>
          <Button className="mt-8" onClick={onClose}>
            Close
          </Button>
        </div>
      )}
    </>
  );
}