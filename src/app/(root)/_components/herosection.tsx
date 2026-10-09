import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Settings2 } from "lucide-react";
import ProductSearch from "./product-search";

const STATS = [
  { value: "200+", label: "Projects delivered" },
  { value: "50+", label: "Clients served" },
  { value: "25+", label: "Years of experience" },
  { value: "24/7", label: "Field support" },
] as const;

const CAPABILITIES = [
  "Automation & control",
  "Instrumentation",
  "Installation & commissioning",
] as const;

const WHATSAPP_LINK =
  "https://wa.me/923218468477?text=Hello%20A.H.%20Engineering%20Services%2C%20I%27d%20like%20to%20discuss%20an%20industrial%20engineering%20project.";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#F7F9FC]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-48 -top-56 h-[34rem] w-[34rem] rounded-full bg-blue-100/70 blur-3xl"
      />

      <div className="relative mx-auto customWidth max-sm:px-5 pb-10 pt-14  sm:pb-12 sm:pt-20  lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primaryBlue/15 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primaryBlue shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primaryBlue" aria-hidden />
              Industrial automation &amp; instrumentation
            </p>

            <h1
              id="hero-heading"
              className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-[#10243E] sm:text-5xl lg:text-[3.8rem]"
            >
              Engineering that keeps your operation{" "}
              <span className="text-primaryBlue">moving forward.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              From reliable field instruments to complete automation and
              control systems, we help industries work smarter, safer, and
              with greater confidence.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-primaryBlue px-5 py-3 text-sm font-semibold text-white shadow-md shadow-primaryBlue/20 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
              >
                Explore our services
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#10243E] transition-colors hover:border-emerald-500/50 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px] text-emerald-600"
                  fill="currentColor"
                >
                  <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.53 0 .18 5.34.18 11.91c0 2.1.55 4.15 1.6 5.96L.08 24l6.28-1.65a11.93 11.93 0 0 0 5.73 1.46h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.49-8.42ZM12.1 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.47 4.45-9.92 9.92-9.92a9.85 9.85 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.06 2.88 1.21 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
                </svg>
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden />
              </a>
            </div>

            <div className="mt-9 border-t border-slate-200 pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Find an instrument or product
              </p>
              <ProductSearch />
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
              {CAPABILITIES.map((capability) => (
                <li key={capability} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-primaryBlue" aria-hidden />
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
            <div
              aria-hidden
              className="absolute -inset-5 rounded-[2rem] bg-blue-200/50 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_-35px_rgba(16,36,62,0.4)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Engineering solutions
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#10243E]">
                    Connected by expertise
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primaryBlue">
                  <Settings2 className="h-5 w-5" aria-hidden />
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="relative rounded-xl bg-[#F7F9FC] p-4 sm:p-5">
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-xl opacity-60"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(0,86,210,0.07) 1px, transparent 1px),linear-gradient(90deg,rgba(0,86,210,0.07) 1px,transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                  <div className="relative flex min-h-[218px] flex-col justify-between gap-5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-slate-500">
                        FIELD
                      </span>
                      <span className="h-px flex-1 border-t border-dashed border-primaryBlue/40" />
                      <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-slate-500">
                        CONTROL
                      </span>
                      <span className="h-px flex-1 border-t border-dashed border-primaryBlue/40" />
                      <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-slate-500">
                        PROCESS
                      </span>
                    </div>

                    <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
                      <div className="rounded-xl border border-blue-100 bg-white p-3 text-center shadow-sm sm:p-4">
                        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-primaryBlue">
                          <span className="h-4 w-4 rounded-full border-[3px] border-current" />
                        </span>
                        <p className="mt-3 text-xs font-semibold text-[#10243E]">Instruments</p>
                        <p className="mt-1 text-[10px] text-slate-500">Measure</p>
                      </div>

                      <ArrowRight className="h-4 w-4 text-primaryBlue/70" aria-hidden />

                      <div className="rounded-xl border border-primaryBlue/20 bg-primaryBlue p-3 text-center shadow-lg shadow-primaryBlue/15 sm:p-4">
                        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white">
                          <Settings2 className="h-5 w-5" aria-hidden />
                        </span>
                        <p className="mt-3 text-xs font-semibold text-white">Automation</p>
                        <p className="mt-1 text-[10px] text-blue-100">Control</p>
                      </div>

                      <ArrowRight className="h-4 w-4 text-primaryBlue/70" aria-hidden />

                      <div className="rounded-xl border border-blue-100 bg-white p-3 text-center shadow-sm sm:p-4">
                        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-primaryBlue">
                          <span className="h-4 w-4 rounded-sm border-[3px] border-current" />
                        </span>
                        <p className="mt-3 text-xs font-semibold text-[#10243E]">Operations</p>
                        <p className="mt-1 text-[10px] text-slate-500">Perform</p>
                      </div>
                    </div>

                    <p className="text-center text-[11px] font-medium text-slate-500">
                      From accurate measurement to dependable plant performance
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-100 bg-white py-3">
                  <div className="px-3 text-center">
                    <p className="text-xs font-semibold text-[#10243E]">Design</p>
                    <p className="mt-1 text-[10px] text-slate-500">Fit-for-purpose</p>
                  </div>
                  <div className="px-3 text-center">
                    <p className="text-xs font-semibold text-[#10243E]">Integrate</p>
                    <p className="mt-1 text-[10px] text-slate-500">Built to work</p>
                  </div>
                  <div className="px-3 text-center">
                    <p className="text-xs font-semibold text-[#10243E]">Support</p>
                    <p className="mt-1 text-[10px] text-slate-500">There when needed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 divide-x divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-y-0 lg:mt-16">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-4 py-4 sm:px-6 sm:py-5">
              <dd className="font-mono text-2xl font-bold tracking-tight text-[#10243E] sm:text-3xl">
                {stat.value}
              </dd>
              <dt className="mt-1 text-xs text-slate-500 sm:text-sm">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
