"use client";

import { useEffect, useId, useRef, useState, FormEvent } from "react";
import { cleanReg, isValidReg } from "@/lib/reg";
import { decorateBookingUrl, pushEvent } from "@/lib/tracking";

const BOOKING_BASE = "https://book.ignitionautocare.uk/garage";

/**
 * Optional booking-app service slug. The /garage page reads ?service=, checks it
 * against its own whitelist and pre-selects just that service; an unknown slug is
 * ignored and it falls back to its default MOT + Full Service selection.
 * Slugs must match GROUPS in the booking app's GarageDetail component.
 */
export default function RegLookupForm({
  compact = false,
  service,
  variant = "default",
}: {
  compact?: boolean;
  service?: string;
  /** "hero": homepage hero style (big plate box, full-width red button underneath). Same booking logic. */
  variant?: "default" | "hero";
}) {
  const [reg, setReg] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  // Unique per instance: pages render several of these (hero, TrustedGarage,
  // footer — four on /local-recovery), and a fixed id="reg-input" meant every
  // label and error message pointed at the first form on the page.
  const uid = useId();
  const inputId = `${uid}-reg`;
  const errorId = `${uid}-err`;
  const started = useRef(false);
  const eventInfo = { form_name: "reg_lookup", service: service ?? "none" };

  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) setLoading(false);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  function handleStart() {
    if (started.current) return;
    started.current = true;
    pushEvent("form_start", eventInfo);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const value = cleanReg(reg);
    if (!value) {
      setError("Please enter your car registration.");
      pushEvent("form_error", { ...eventInfo, error_type: "empty" });
      return;
    }
    if (!isValidReg(value)) {
      setError("That doesn't look like a valid UK registration. Try e.g. AB12 CDE.");
      pushEvent("form_error", { ...eventInfo, error_type: "invalid_format" });
      return;
    }

    setError(null);
    setLoading(true);
    const params = new URLSearchParams({ vrm: value });
    if (service) params.set("service", service);
    pushEvent("form_submit", eventInfo);
    pushEvent("booking_redirect", eventInfo);
    window.location.href = decorateBookingUrl(`${BOOKING_BASE}?${params.toString()}`);
  }

  if (variant === "hero") {
    return (
      <form onSubmit={handleSubmit} noValidate className="w-full">
        <label htmlFor={inputId} className="sr-only">
          Enter your reg
        </label>
        <div className="flex overflow-hidden rounded-xl border-2 border-ink-900/80 bg-yellow-300 focus-within:ring-2 focus-within:ring-brand-300">
          <span
            aria-hidden="true"
            className="flex w-12 shrink-0 flex-col items-center justify-center gap-0.5 bg-blue-700 text-[11px] font-bold leading-none text-white sm:w-14 sm:text-xs"
          >
            <svg viewBox="0 0 60 30" className="h-3 w-5 sm:h-3.5 sm:w-6" aria-hidden="true">
              <clipPath id={`${uid}-uk`}><path d="M0,0 v30 h60 v-30 z" /></clipPath>
              <g clipPath={`url(#${uid}-uk)`}>
                <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
                <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
                <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
                <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
                <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
              </g>
            </svg>
            UK
          </span>
          <input
            id={inputId}
            type="text"
            inputMode="text"
            autoComplete="off"
            spellCheck={false}
            maxLength={12}
            placeholder="Enter your reg"
            value={reg}
            onFocus={handleStart}
            onChange={(e) => {
              setReg(e.target.value.toUpperCase());
              if (error) setError(null);
            }}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="min-w-0 flex-1 bg-transparent py-3.5 text-center font-plate text-xl min-[375px]:text-2xl font-bold uppercase tracking-[0.15em] text-ink-900 placeholder:font-sans placeholder:font-extrabold placeholder:normal-case placeholder:tracking-normal placeholder:text-ink-900 focus:outline-none sm:text-3xl"
          />
        </div>
        {error && (
          <p id={errorId} role="alert" className="mt-2 text-sm font-medium text-red-600">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3.5 text-lg font-bold text-white min-[375px]:text-xl shadow-md transition hover:bg-brand-700 disabled:opacity-70 sm:text-2xl"
        >
          {loading ? "Loading…" : <>View prices &amp; book <span aria-hidden="true">→</span></>}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "" : "w-full max-w-xl"}>
      {!compact && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-500">
          Book quickly and easily
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          Enter Car Registration
        </label>
        <div className="relative flex-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center rounded-l-xl bg-blue-700 text-[10px] font-bold leading-tight text-white"
          >
            GB
          </span>
          <input
            id={inputId}
            type="text"
            inputMode="text"
            autoComplete="off"
            spellCheck={false}
            maxLength={12}
            placeholder="Enter Car Registration"
            value={reg}
            onFocus={handleStart}
            onChange={(e) => {
              setReg(e.target.value.toUpperCase());
              if (error) setError(null);
            }}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="w-full rounded-xl border-2 border-ink-900/15 bg-yellow-300 py-3.5 pl-14 pr-4 text-center font-plate text-xl font-bold uppercase tracking-[0.2em] text-ink-900 placeholder:text-base placeholder:font-sans placeholder:font-medium placeholder:normal-case placeholder:tracking-normal placeholder:text-ink-700/60 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-300"
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary whitespace-nowrap px-8 text-base">
          {loading ? (
            <>
              <svg
                className="h-5 w-5 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              Loading…
            </>
          ) : (
            "Get a Price Now!"
          )}
        </button>
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
