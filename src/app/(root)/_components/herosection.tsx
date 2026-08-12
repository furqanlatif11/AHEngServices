"use client";

/**
 * A.H. Engineering Services — Hero
 * ────────────────────────────────────────────────────────────────────────────
 * Layout: dark plant photograph, left-aligned argument, right-aligned quote
 * form. The form is the hero's job — an engineer with a live problem should be
 * able to describe it without scrolling.
 *
 * Responsive behaviour
 *   < 1024px  single column — headline, actions, form card, feature strip.
 *             The side rail collapses to a WhatsApp button, bottom-right.
 *   ≥ 1024px  7 / 5 split, form card floats over the photograph,
 *             vertical action rail pinned to the right edge.
 *
 * Tailwind + lucide-react only. No extra runtime dependencies.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Download,
  Headset,
  Loader2,
  MessageCircle,
  Play,
  ShieldCheck,
  Workflow,
  X,
} from "lucide-react";

/* ─── Brand tokens ───────────────────────────────────────────────────────── */
/* Matches the navbar. Change here to re-skin the whole section. */

const THEME = {
  "--hero-navy": "#071A33",
  "--hero-navy-2": "#0B2A4A",
  "--hero-blue": "#0056D2",
  "--hero-blue-dark": "#155A94",
  "--hero-sky": "#0056D2",
} as React.CSSProperties;

/* ─── Content ────────────────────────────────────────────────────────────── */

const HERO_IMAGE = "/assets/images/hero-plant.webp";
const BROCHURE_URL = "/assets/AHE-Company-Profile.pdf";
const VIDEO_ID = "dQw4w9WgXcQ"; // ← replace with the real YouTube ID
const WHATSAPP = "923218468477";

const FEATURES = [
  {
    Icon: Workflow,
    title: "End-to-End Solutions",
    body: "From concept to commissioning and beyond.",
  },
  {
    Icon: ShieldCheck,
    title: "Proven Expertise",
    body: "Engineered for accuracy, uptime and efficiency.",
  },
  {
    Icon: Headset,
    title: "Always Here",
    body: "24/7 response for uninterrupted operations.",
  },
];

const INDUSTRIES = [
  "Oil & Gas",
  "Power Generation",
  "Chemical & Petrochemical",
  "Pharmaceutical",
  "Food & Beverage",
  "Water & Wastewater",
  "Sugar, Textile & Paper",
  "Other",
];

/* ─── Quote form ─────────────────────────────────────────────────────────── */

type Field = "company" | "name" | "email" | "phone" | "industry" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMPTY: Values = {
  company: "",
  name: "",
  email: "",
  phone: "",
  industry: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (!v.company.trim()) e.company = "Enter your company name.";
  if (!v.name.trim()) e.name = "Enter a contact name.";
  if (!v.email.trim()) e.email = "Enter a work email.";
  else if (!EMAIL_RE.test(v.email.trim()))
    e.email = "That email doesn't look right.";
  if (!v.phone.trim()) e.phone = "Enter a phone number.";
  if (!v.industry) e.industry = "Select an industry.";
  if (v.message.trim().length < 10)
    e.message = "Tell us a little more — 10 characters minimum.";
  return e;
};

const fieldClass = (invalid?: boolean) =>
  `w-full rounded-lg border bg-white px-3.5 py-2.5 text-[13.5px] text-slate-800 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
    invalid
      ? "border-red-300 focus:border-red-400 focus:ring-red-100"
      : "border-slate-200 focus:border-[var(--hero-blue)] focus:ring-[var(--hero-blue)]/15"
  }`;

const FieldError: React.FC<{ id: string; message?: string }> = ({
  id,
  message,
}) =>
  message ? (
    <p id={id} className="mt-1 text-[11.5px] text-red-600">
      {message}
    </p>
  ) : null;

const QuoteForm: React.FC<{
  endpoint?: string;
  onSubmit?: (values: Values) => Promise<void> | void;
}> = ({ endpoint = "/api/quote", onSubmit }) => {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const trapRef = useRef<HTMLInputElement>(null); // honeypot

  const set =
    (field: Field) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      setErrors((p) => (p[field] ? { ...p, [field]: undefined } : p));
    };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    // Bot filled the hidden field — accept silently, send nothing.
    if (trapRef.current?.value) return setStatus("success");

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = document.querySelector<HTMLElement>(
        "[data-invalid='true']",
      );
      first?.focus();
      return;
    }

    setStatus("submitting");
    try {
      if (onSubmit) await onSubmit(values);
      else {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(String(res.status));
      }
      setStatus("success");
      setValues(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl bg-white p-8 text-center shadow-[0_28px_70px_-24px_rgba(3,16,34,0.65)]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={28} />
        </span>
        <h3 className="mt-5 text-[19px] font-bold text-slate-900">
          Request received
        </h3>
        <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-slate-500">
          An engineer will reply within one working day. For a breakdown, call{" "}
          <a
            href="tel:+923218468477"
            className="font-semibold text-[var(--hero-blue)]"
          >
            +92 321 8468477
          </a>{" "}
          and we&apos;ll pick up.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-[12.5px] font-semibold text-[var(--hero-blue)] underline-offset-4 hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-labelledby="quote-heading"
      className="rounded-2xl bg-white p-6 shadow-[0_28px_70px_-24px_rgba(3,16,34,0.65)] sm:p-7"
    >
      <h2
        id="quote-heading"
        className="text-[20px] font-bold tracking-tight text-slate-900"
      >
        Request a Quote
      </h2>
      <p className="mt-1.5 text-[13px] text-slate-500">
        Send your requirements and we&apos;ll get back to you.
      </p>

      <div className="mt-5 grid gap-3.5">
        {/* Company / contact */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="q-company" className="sr-only">
              Company name
            </label>
            <input
              id="q-company"
              name="company"
              autoComplete="organization"
              placeholder="Company Name"
              value={values.company}
              onChange={set("company")}
              aria-invalid={!!errors.company}
              data-invalid={!!errors.company}
              aria-describedby={errors.company ? "e-company" : undefined}
              className={fieldClass(!!errors.company)}
            />
            <FieldError id="e-company" message={errors.company} />
          </div>

          <div>
            <label htmlFor="q-name" className="sr-only">
              Contact name
            </label>
            <input
              id="q-name"
              name="name"
              autoComplete="name"
              placeholder="Contact Name"
              value={values.name}
              onChange={set("name")}
              aria-invalid={!!errors.name}
              data-invalid={!!errors.name}
              aria-describedby={errors.name ? "e-name" : undefined}
              className={fieldClass(!!errors.name)}
            />
            <FieldError id="e-name" message={errors.name} />
          </div>
        </div>

        {/* Email / phone */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="q-email" className="sr-only">
              Work email
            </label>
            <input
              id="q-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Work Email"
              value={values.email}
              onChange={set("email")}
              aria-invalid={!!errors.email}
              data-invalid={!!errors.email}
              aria-describedby={errors.email ? "e-email" : undefined}
              className={fieldClass(!!errors.email)}
            />
            <FieldError id="e-email" message={errors.email} />
          </div>

          <div>
            <label htmlFor="q-phone" className="sr-only">
              Phone number
            </label>
            <input
              id="q-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Phone Number"
              value={values.phone}
              onChange={set("phone")}
              aria-invalid={!!errors.phone}
              data-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "e-phone" : undefined}
              className={fieldClass(!!errors.phone)}
            />
            <FieldError id="e-phone" message={errors.phone} />
          </div>
        </div>

        {/* Industry */}
        <div>
          <label
            htmlFor="q-industry"
            className="mb-1.5 block text-[12px] font-medium text-slate-600"
          >
            Industry
          </label>
          <div className="relative">
            <select
              id="q-industry"
              name="industry"
              value={values.industry}
              onChange={set("industry")}
              aria-invalid={!!errors.industry}
              data-invalid={!!errors.industry}
              aria-describedby={errors.industry ? "e-industry" : undefined}
              className={`${fieldClass(!!errors.industry)} appearance-none pr-9 ${
                values.industry ? "text-slate-800" : "text-slate-400"
              }`}
            >
              <option value="">Select Industry</option>
              {INDUSTRIES.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              aria-hidden
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>
          <FieldError id="e-industry" message={errors.industry} />
        </div>

        {/* Requirements */}
        <div>
          <label
            htmlFor="q-message"
            className="mb-1.5 block text-[12px] font-medium text-slate-600"
          >
            Your requirements
          </label>
          <textarea
            id="q-message"
            name="message"
            rows={4}
            placeholder="Tell us about your project — instrument, tag numbers, plant conditions, timeline…"
            value={values.message}
            onChange={set("message")}
            aria-invalid={!!errors.message}
            data-invalid={!!errors.message}
            aria-describedby={errors.message ? "e-message" : undefined}
            className={`${fieldClass(!!errors.message)} resize-none leading-relaxed`}
          />
          <FieldError id="e-message" message={errors.message} />
        </div>

        {/* Honeypot — hidden from people, irresistible to bots */}
        <input
          ref={trapRef}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="absolute h-0 w-0 opacity-0"
        />

        <button
          type="submit"
          disabled={status === "submitting"}
          className="group mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--hero-blue)] px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[var(--hero-blue-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-blue)]/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={15} className="animate-spin" aria-hidden />
              Sending
            </>
          ) : (
            <>
              Submit Request
              <ArrowRight
                size={15}
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </>
          )}
        </button>

        <p
          role="status"
          aria-live="polite"
          className="min-h-[1rem] text-[12px]"
        >
          {status === "error" && (
            <span className="text-red-600">
              That didn&apos;t send. Email{" "}
              <a
                href="mailto:sales@ahengineeringservices.com"
                className="font-semibold underline underline-offset-2"
              >
                sales@ahengineeringservices.com
              </a>{" "}
              or try again.
            </span>
          )}
        </p>
      </div>
    </form>
  );
};

/* ─── Side action rail ───────────────────────────────────────────────────── */

const RAIL = [
  {
    label: "Quick Contact",
    href: "/contact",
    Icon: Headset,
    tone: "bg-white text-[var(--hero-blue)] hover:bg-[var(--hero-blue)] hover:text-white",
  },
  {
    label: "Download Brochure",
    href: BROCHURE_URL,
    Icon: Download,
    tone: "bg-white text-[var(--hero-blue)] hover:bg-[var(--hero-blue)] hover:text-white",
    download: true,
  },
  {
    label: "WhatsApp Chat",
    href: `https://wa.me/${WHATSAPP}`,
    Icon: MessageCircle,
    tone: "bg-[#25D366] text-white hover:bg-[#1FBA57]",
    external: true,
  },
];

const SideRail: React.FC = () => (
  <>
    {/* Desktop — pinned rail */}
    <div className="pointer-events-none fixed right-4 top-1/2 z-[90] hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex">
      {RAIL.map(({ label, href, Icon, tone, external, download }) => (
        <a
          key={label}
          href={href}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          {...(download ? { download: true } : {})}
          className={`pointer-events-auto group flex h-11 w-11 items-center justify-center rounded-full shadow-lg shadow-slate-900/25 ring-1 ring-slate-900/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${tone}`}
        >
          <Icon size={17} aria-hidden />
          <span className="sr-only">{label}</span>
          <span
            aria-hidden
            className="pointer-events-none absolute right-14 whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1.5 text-[11.5px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
          >
            {label}
          </span>
        </a>
      ))}
    </div>

    {/* Mobile — one button, the one people actually press */}
    <a
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[90] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-900/25 transition-colors hover:bg-[#1FBA57] xl:hidden"
    >
      <MessageCircle size={20} aria-hidden />
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  </>
);

/* ─── Video modal ────────────────────────────────────────────────────────── */

const VideoModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Company video"
      className="fixed inset-0 z-[130] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
        >
          <X size={18} />
        </button>
        <div className="aspect-video w-full">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
            title="A.H. Engineering Services"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
};

/* ─── Hero ───────────────────────────────────────────────────────────────── */

const HeroSection: React.FC<{
  quoteEndpoint?: string;
  onQuoteSubmit?: (values: Values) => Promise<void> | void;
}> = ({ quoteEndpoint, onQuoteSubmit }) => {
  const [videoOpen, setVideoOpen] = useState(false);
  const openVideo = useCallback(() => setVideoOpen(true), []);
  const closeVideo = useCallback(() => setVideoOpen(false), []);

  return (
    <section
      style={THEME}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[var(--hero-navy)]"
    >
      <style>{`
        @keyframes hero-rise { from { opacity:0; transform: translate3d(0,18px,0) } to { opacity:1; transform:none } }
        .hero-rise   { animation: hero-rise .6s cubic-bezier(.16,1,.3,1) both }
        .hero-rise-2 { animation: hero-rise .6s cubic-bezier(.16,1,.3,1) .12s both }
        .hero-rise-3 { animation: hero-rise .6s cubic-bezier(.16,1,.3,1) .24s both }
        @media (prefers-reduced-motion: reduce) {
          .hero-rise, .hero-rise-2, .hero-rise-3 { animation: none }
        }
      `}</style>

      {/* Photograph + tint */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,26,51,0.98)_0%,rgba(7,26,51,0.96)_36%,transparent_52%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--hero-navy)] to-transparent" />
      </div>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 max-sm:px-5 pb-16 pt-16  lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-24 xl:pr-24">
        {/* ── Left: the argument ─────────────────────────────────────────── */}
        <div className="hero-rise lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden />
            Industrial Automation &amp; Control
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-bold tracking-tight text-white"
            style={{
              fontSize: "clamp(2.1rem, 5.4vw, 3.75rem)",
              lineHeight: 1.08,
            }}
          >
            Engineering Solutions.
            <br />
            That Drive{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span
                aria-hidden
                className="absolute inset-x-[-2px] bottom-[0.1em] -z-10 h-[0.42em] -skew-x-6 rounded-sm bg-gradient-to-r from-[var(--hero-blue)] via-[var(--hero-blue)]/80 to-[var(--hero-blue)]/10"
              />
              Performance
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-300/90 sm:text-base">
            We deliver end-to-end automation, instrumentation and process
            control solutions that improve efficiency, reliability and safety
            across industries.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[var(--hero-blue)] px-6 py-3.5 text-[13.5px] font-semibold text-white shadow-lg shadow-[var(--hero-blue)]/25 transition-colors hover:bg-[var(--hero-blue-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Explore Our Services
              <ArrowRight
                size={15}
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>

            <button
              type="button"
              onClick={openVideo}
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/25 px-6 py-3.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                <Play
                  size={11}
                  className="translate-x-[1px] fill-current"
                  aria-hidden
                />
              </span>
              Watch Our Video
            </button>
          </div>

          {/* Feature strip */}
          <ul className="mt-12 grid gap-6 border-t border-white/10 pt-8 list-none p-0 sm:grid-cols-3 sm:gap-5 lg:mt-14">
            {FEATURES.map(({ Icon, title, body }) => (
              <li key={title} className="hero-rise-2 flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[var(--hero-sky)] ring-1 ring-white/10">
                  <Icon size={17} aria-hidden />
                </span>
                <span>
                  <span className="block text-[13.5px] font-semibold text-white">
                    {title}
                  </span>
                  <span className="mt-1 block text-[12.5px] leading-relaxed text-slate-400">
                    {body}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: the form ────────────────────────────────────────────── */}
        <div className="hero-rise-3 w-full lg:col-span-5">
          <QuoteForm endpoint={quoteEndpoint} onSubmit={onQuoteSubmit} />
        </div>
      </div>

      <SideRail />
      <VideoModal open={videoOpen} onClose={closeVideo} />
    </section>
  );
};

export default HeroSection;
