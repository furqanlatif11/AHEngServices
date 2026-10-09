import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Radio,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const CHANNEL_URL = "https://whatsapp.com/channel/0029VbBZYTQDZ4LR0bQCi11j";

const CHANNEL_TOPICS = [
  {
    icon: BarChart3,
    title: "Products & solutions",
    description: "Instrumentation, automation, and industrial equipment.",
  },
  {
    icon: Radio,
    title: "Technical insights",
    description: "Useful notes on applications, selection, and technology.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Company updates",
    description: "News and updates from A. H. Engineering Services.",
  },
];

export default function WhatsAppPromo() {
  return (
    <section
      aria-labelledby="whatsapp-channel-heading"
      className="sectionSpacing bg-white"
    >
      <div className="customWidth mx-auto px-5 sm:px-8 lg:px-0">
        <div className="relative isolate overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC]">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full bg-green-100/70 blur-3xl"
          />
          <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/25 bg-[#25D366]/10 px-3 py-1.5 text-xs font-semibold text-[#128C4A]">
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                A. H. Engineering on WhatsApp
              </p>

              <h2
                id="whatsapp-channel-heading"
                className="sectionHeading mt-5 max-w-2xl"
              >
                Follow our channel{" "}
                <span className="text-[#128C4A]">on WhatsApp</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                Open our WhatsApp channel and tap <strong className="font-semibold text-slate-800">Follow</strong> to keep
                product updates, practical technical insights, and company news
                in your WhatsApp Updates tab.
              </p>

              <ul className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {CHANNEL_TOPICS.map(({ icon: Icon, title, description }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-primaryBlue shadow-sm ring-1 ring-slate-200/80">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-slate-900">
                        {title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-slate-600">
                        {description}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <Link
                  href={CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#073B25] shadow-sm transition-colors hover:bg-[#1FBE5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#128C4A] focus-visible:ring-offset-2"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  Open WhatsApp &amp; follow
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="text-xs leading-5 text-slate-500">
                  You’ll land on the channel; follow it there to connect.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#D6E8DF] bg-[#E9E5DC] shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)]">
                <div className="flex items-center gap-3 bg-[#075E54] px-4 py-4 text-white sm:px-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#25D366]">
                    <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      A. H. Engineering Services
                    </p>
                    <p className="mt-0.5 text-xs text-green-100">
                      WhatsApp Channel
                    </p>
                  </div>
                  <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                    Updates
                  </span>
                </div>

                <div className="space-y-3 bg-[radial-gradient(#c9c2b8_0.7px,transparent_0.7px)] bg-[size:12px_12px] p-4 sm:p-5">
                  <p className="mx-auto w-fit rounded-md bg-white/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-slate-500 shadow-sm">
                    Channel preview
                  </p>
                  {CHANNEL_TOPICS.map(({ icon: Icon, title, description }) => (
                    <div
                      key={title}
                      className="relative flex max-w-[95%] items-start gap-3 rounded-xl rounded-tl-sm bg-white p-3.5 shadow-sm"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F8EF] text-[#128C4A]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1 pb-3">
                        <span className="block text-xs font-semibold text-slate-800">
                          {title}
                        </span>
                        <span className="mt-1 block text-[11px] leading-4 text-slate-600">
                          {description}
                        </span>
                      </span>
                      <span className="absolute bottom-2 right-3 text-[9px] text-slate-400">
                        Channel update
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-2 border-t border-[#D6E8DF] bg-white px-4 py-3 text-[11px] font-medium text-[#128C4A]">
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  Tap “Follow” in WhatsApp to get channel updates
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
