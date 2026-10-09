import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  MoveUpRight,
} from "lucide-react";
import {
  getServicePage,
  SERVICE_PAGES,
} from "../service-data";

const SITE_URL = "https://www.ahengineeringservices.com";

function structuredData(service: ReturnType<typeof getServicePage>) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.description,
        url: `${SITE_URL}/service/${service.slug}`,
        provider: {
          "@type": "Organization",
          name: "A. H. Engineering Services",
          url: SITE_URL,
        },
        areaServed: {
          "@type": "Country",
          name: "Pakistan",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${SITE_URL}/service/${service.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
    ],
  }).replace(/</g, "\\u003c");
}

export default function ServiceLanding({ slug }: { slug: string }) {
  const service = getServicePage(slug);
  const Icon = service.icon;
  const relatedServices = Object.values(SERVICE_PAGES).filter(
    (item) => item.slug !== service.slug,
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData(service) }}
      />

      <nav aria-label="Breadcrumb" className="customWidth px-5 pt-5 sm:px-8">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <li>
            <Link className="transition-colors hover:text-primaryBlue" href="/">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li>
            <Link
              className="transition-colors hover:text-primaryBlue"
              href="/services"
            >
              Services
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li aria-current="page" className="text-slate-800">
            {service.title}
          </li>
        </ol>
      </nav>

      <section
        aria-labelledby="service-heading"
        className="relative isolate overflow-hidden bg-[#F7F9FC]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-44 -z-10 h-[34rem] w-[34rem] rounded-full bg-blue-100/80 blur-3xl"
        />
        <div className="customWidth mx-auto grid gap-10 px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-primaryBlue/15 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primaryBlue shadow-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-primaryBlue"
                aria-hidden="true"
              />
              {service.eyebrow}
            </p>
            <h1
              id="service-heading"
              className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-[#10243E] sm:text-5xl lg:text-[3.65rem]"
            >
              {service.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {service.description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-primaryBlue px-5 py-3 text-sm font-semibold text-white shadow-md shadow-primaryBlue/20 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
              >
                Discuss your requirements
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              {service.slug === "instruments-and-systems" ? (
                <Link
                  href="/products"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#10243E] transition-colors hover:border-primaryBlue/40 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
                >
                  Browse products
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <a
                  href="tel:+923218468477"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#10243E] transition-colors hover:border-primaryBlue/40 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
                >
                  Call our team
                  <MoveUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
              {[
                "Scope confirmed before work begins",
                "Project-specific planning",
                "Technical handover considered",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check
                    className="h-3.5 w-3.5 text-primaryBlue"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="relative lg:col-span-5">
            <div className="absolute -inset-3 rounded-[2rem] bg-blue-100/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_-35px_rgba(16,36,62,0.38)]">
              <div className="flex items-center gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-primaryBlue">
                  <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Service overview
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-[#10243E]">
                    {service.title}
                  </h2>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-600">
                  {service.overview}
                </p>
                <div className="mt-5 rounded-xl bg-[#F7F9FC] p-4">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primaryBlue">
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    Typical scope
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {service.scope.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-5 text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primaryBlue"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500">
                  <FileCheck2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primaryBlue"
                    aria-hidden="true"
                  />
                  Final scope and deliverables are confirmed against your
                  requirements and site conditions.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="service-scope-heading"
        className="sectionSpacing bg-white"
      >
        <div className="customWidth mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primaryBlue">
              What we can help with
            </p>
            <h2 id="service-scope-heading" className="sectionHeading mt-3">
              A clear scope for{" "}
              <span className="sectionHeadingAccent">{service.title}</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Activities are tailored to the application and agreed project
              boundaries. Typical areas include:
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {service.scope.map((item, index) => (
              <li
                key={item}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-colors hover:border-primaryBlue/30 hover:bg-white"
              >
                <span className="font-mono text-xs font-semibold tracking-wide text-primaryBlue">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-sm font-semibold leading-6 text-slate-900">
                  {item}
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="service-process-heading"
        className="sectionSpacing bg-[#F7F9FC]"
      >
        <div className="customWidth mx-auto px-5 sm:px-8">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primaryBlue">
                A practical approach
              </p>
              <h2 id="service-process-heading" className="sectionHeading mt-3">
                From requirements{" "}
                <span className="sectionHeadingAccent">to handover</span>
              </h2>
            </div>
            <p className="text-sm leading-7 text-slate-600 sm:text-base lg:col-span-5">
              A straightforward sequence helps align technical work with
              project needs and keeps decisions visible to your team.
            </p>
          </div>

          <ol className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {service.process.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <span className="font-mono text-xs font-semibold text-primaryBlue">
                  STEP 0{index + 1}
                </span>
                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="service-applications-heading"
        className="sectionSpacing bg-white"
      >
        <div className="customWidth mx-auto grid gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primaryBlue">
              Where this fits
            </p>
            <h2
              id="service-applications-heading"
              className="sectionHeading mt-3"
            >
              Support for real{" "}
              <span className="sectionHeadingAccent">plant requirements</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Whether you are planning new work or addressing an existing
              system, share the operating context so the right scope can be
              discussed.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {service.applications.map((application) => (
              <li
                key={application}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-primaryBlue">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium leading-6 text-slate-700">
                  {application}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="service-faq-heading"
        className="sectionSpacing bg-[#F7F9FC]"
      >
        <div className="customWidth mx-auto grid gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primaryBlue">
              Helpful information
            </p>
            <h2 id="service-faq-heading" className="sectionHeading mt-3">
              Common{" "}
              <span className="sectionHeadingAccent">questions</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Need a specific answer for your facility or project? Contact our
              team with the details and we can discuss the requirements.
            </p>
          </div>
          <div className="space-y-3 lg:col-span-8">
            {service.faqs.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-2xl border border-slate-200 bg-white open:border-primaryBlue/30"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 px-4 py-4 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primaryBlue sm:px-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex-1 text-sm font-semibold leading-6 text-slate-900">
                    {question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-50 text-primaryBlue transition-transform group-open:rotate-180"
                  >
                    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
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
                <div className="border-t border-slate-100 px-4 pb-4 pt-3 sm:px-5">
                  <p className="text-sm leading-7 text-slate-600">{answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="customWidth mx-auto overflow-hidden rounded-2xl bg-[linear-gradient(115deg,#10243E_0%,#123B70_65%,#1757A6_100%)] px-6 py-8 text-white sm:px-9 sm:py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-200">
                Start a conversation
              </p>
              <h2 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
                Discuss your {service.title.toLowerCase()} requirements.
              </h2>
              <p className="mt-2 text-sm leading-6 text-blue-100">
                Share your application, existing system details, and project
                constraints with our team.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-primaryBlue transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-900"
            >
              Contact our team
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <nav
        aria-label="Other services"
        className="bg-white px-5 pb-14 sm:px-8"
      >
        <div className="customWidth mx-auto border-t border-slate-200 pt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Explore other services
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {relatedServices.map((related) => (
              <li key={related.slug}>
                <Link
                  href={`/service/${related.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-primaryBlue/30 hover:bg-blue-50 hover:text-primaryBlue"
                >
                  {related.title}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
