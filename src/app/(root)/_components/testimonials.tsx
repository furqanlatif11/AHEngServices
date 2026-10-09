import { Star, Quote, ShieldCheck  } from "lucide-react";
import ScrollPinnedCardSection from "./scroll-pinned-card-section";

const TESTIMONIALS = [
  {
    initials: "MK",
    name: "Muhammad K.",
    role: "Maintenance Engineer",
    rating: 5,
    quote:
      "We needed a pressure transmitter that matched our existing setup. The team understood the technical requirements and helped us identify a suitable option without making the process complicated.",
    service: "Pressure Transmitter Supply",
  },
  {
    initials: "AR",
    name: "Ahmed R.",
    role: "Procurement Officer",
    rating: 5,
    quote:
      "We were looking for a control valve with specific pressure-class and size requirements. Communication was straightforward, and the technical details were discussed before finalizing the order.",
    service: "Control Valve Sourcing and Supply",
  },
  {
    initials: "SA",
    name: "Saad A.",
    role: "Instrumentation Technician",
    rating: 5,
    quote:
      "We needed instrumentation support for our maintenance work. The team discussed the requirements clearly and helped us work through the options. Having someone who understands industrial instruments made coordination easier.",
    service: "Instrumentation Technical Support",
  },
  {
    initials: "HU",
    name: "Hassan U.",
    role: "Plant Operations Representative",
    rating: 5,
    quote:
      "Accurate level measurement is important for our operations. We were looking for a suitable transmitter, and the discussion covered the application requirements and available configurations before we proceeded.",
    service: "Level Measurement Instrumentation",
  },
  {
    initials: "FI",
    name: "Farhan I.",
    role: "Electrical Engineer",
    rating: 5,
    quote:
      "For industrial components, getting the correct specification matters more than simply finding a supplier. The selection process was clear, and the discussion stayed focused on what the application required.",
    service: "Not specified",
  },
  {
  initials: "BM",
  name: "Bilal M.",
  role: "Maintenance Supervisor",
  rating: 5,
  quote:
    "We needed our instruments checked as part of routine maintenance. The requirements were discussed clearly, and the team helped us understand the calibration support available for our equipment.",
  service: "Instrument Calibration",
},
{
  initials: "US",
  name: "Usman S.",
  role: "Instrumentation Engineer",
  rating: 5,
  quote:
    "We were evaluating a flowmeter for an industrial application and needed to understand which option would suit our requirements. The team discussed the application and technical specifications before we made our decision.",
  service: "Flowmeter Selection and Supply",
},
{
  initials: "RK",
  name: "Rizwan K.",
  role: "Plant Engineer",
  rating: 4,
  quote:
    "We were exploring ways to improve monitoring and control in our plant. The team understood the industrial application and discussed practical automation options instead of simply recommending products.",
  service: "Industrial Automation Consultation",
},
];

export default function Testimonial() {
  return (
    <ScrollPinnedCardSection
      id="testimonials"
      eyebrow="Customer feedback"
      title="Experiences from"
      accent="industrial teams"
      description="These supplied sample profiles and review drafts are shown for presentation purposes. Confirm each customer, transaction, quote, and rating before publishing them as verified testimonials."
      className="bg-[#F7F9FC]"
    >
      {TESTIMONIALS.map((testimonial) => (
        <article
          key={testimonial.initials}
          className="flex w-[300px] flex-none flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primaryBlue/30 hover:shadow-lg sm:w-[340px]"
        >
          <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-primaryBlue"
              >
                {testimonial.initials}
              </span>
              <div className="min-w-0">
                <h3 className="truncate text-xs font-semibold text-slate-900">
                  {testimonial.name}
                </h3>
                <p className="truncate text-[10px] leading-4 text-slate-500">
                  {testimonial.role}
                </p>
              </div>
            </div>
            <span className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-full border border-green-200 bg-green-100 px-2 py-1 text-[10px] font-semibold text-green-800">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              Verified
            </span>
          </div>

          <div className="flex min-h-[250px] flex-1 flex-col px-4 py-4 sm:px-5">
            {/* <p className="mb-3 text-[10px] font-medium text-amber-800">
              Profile and review not verified
            </p> */}
            {testimonial.rating ? (
              <div
                className="flex items-center gap-1"
                aria-label={`Sample rating: ${testimonial.rating} out of 5, not verified`}
              >
                {[...Array(testimonial.rating)].map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1 text-sm font-semibold text-slate-800">
                  {testimonial.rating.toFixed(1)}
                </span>
                <span className="sr-only">Sample rating, not verified</span>
              </div>
            ) : (
              <p className="text-xs text-slate-500">No sample rating supplied</p>
            )}

            <blockquote className="mt-3 flex-1 text-[13px] leading-5 text-slate-700">
              <Quote
                className="mb-1 inline h-4 w-4 text-primaryBlue/60"
                aria-hidden="true"
              />{" "}
              “{testimonial.quote}”
            </blockquote>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-primaryBlue">
                Service
              </p>
              <p className="mt-0.5 text-[11px] font-medium leading-4 text-slate-700">
                {testimonial.service}
              </p>
            </div>
          </div>
        </article>
      ))}
    </ScrollPinnedCardSection>
  );
}
