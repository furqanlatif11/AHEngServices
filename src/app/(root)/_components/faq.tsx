import { ArrowDownRight, CircleHelp } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  data: FAQItem[];
}

function serializeJsonLd(data: FAQItem[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  }).replace(/</g, "\\u003c");
}

export default function Faq({ data }: FAQProps) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="sectionSpacing bg-[#F7F9FC]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
      />

      <div className="customWidth mx-auto grid gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-primaryBlue/15 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primaryBlue">
            <CircleHelp className="h-4 w-4" aria-hidden="true" />
            Support &amp; information
          </p>
          <h2 id="faq-heading" className="sectionHeading mt-4">
            Frequently asked{" "}
            <span className="sectionHeadingAccent">questions</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 sm:text-base">
            Find quick answers about our engineering services, project
            delivery, and technical support.
          </p>
          <div className="mt-6 hidden items-center gap-2 text-xs font-semibold text-primaryBlue lg:flex">
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            Browse the answers
          </div>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {data.map(({ question, answer }, index) => (
            <details
              key={question}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors open:border-primaryBlue/30 open:shadow-[0_12px_32px_-24px_rgba(0,86,210,0.45)]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 px-4 py-4 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primaryBlue sm:px-5 sm:py-[1.125rem] [&::-webkit-details-marker]:hidden">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 font-mono text-xs font-semibold text-slate-500 transition-colors group-open:bg-blue-50 group-open:text-primaryBlue">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-left text-sm font-semibold leading-6 text-slate-900 sm:text-base">
                  {question}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all group-open:rotate-180 group-open:border-primaryBlue/20 group-open:bg-blue-50 group-open:text-primaryBlue"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="m5 7.5 5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </summary>
              <div className="border-t border-slate-100 px-4 pb-5 pt-4 sm:pl-[4.25rem] sm:pr-6">
                <p className="max-w-3xl text-sm leading-7 text-slate-600">
                  {answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
