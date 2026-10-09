import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Droplets,
  Factory,
  Flame,
  FlaskConical,
  Wheat,
  type LucideIcon,
} from "lucide-react";

type Industry = {
  title: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  description: string;
  focus: string;
};

const INDUSTRIES: Industry[] = [
  {
    title: "Oil, Gas & Power",
    image: "/assets/images/powerPlant.png",
    imageAlt: "Industrial power generation facility",
    icon: Flame,
    description:
      "Support critical plant operations with dependable measurement, control, and field service.",
    focus: "Process control · Instrumentation · Plant reliability",
  },
  {
    title: "Manufacturing",
    image: "/assets/images/manufacturingImg.png",
    imageAlt: "Modern manufacturing production line",
    icon: Factory,
    description:
      "Connect equipment and control systems to help keep production consistent and efficient.",
    focus: "Machine control · Monitoring · System integration",
  },
  {
    title: "Chemical Processing",
    image: "/assets/images/chemicalsImg.png",
    imageAlt: "Chemical processing plant and storage vessels",
    icon: FlaskConical,
    description:
      "Apply process instrumentation and automation to demanding, closely monitored operations.",
    focus: "Flow and pressure · Process measurement · Control systems",
  },
  {
    title: "Food & Beverage",
    image: "/assets/images/food&beverage.png",
    imageAlt: "Food and beverage processing equipment",
    icon: Wheat,
    description:
      "Help manage repeatable processing with clear visibility into essential operating conditions.",
    focus: "Temperature · Batch processes · Production monitoring",
  },
  {
    title: "Smart Manufacturing",
    image: "/assets/images/smartManufacturing.png",
    imageAlt: "Connected industrial automation and manufacturing systems",
    icon: Cpu,
    description:
      "Bring plant-floor equipment and control technologies together for more informed operations.",
    focus: "PLC and SCADA · Connectivity · Operational visibility",
  },
  {
    title: "Textiles & Distilleries",
    image: "/assets/images/DistilleryPlant.png",
    imageAlt: "Industrial processing equipment at a distillery",
    icon: Droplets,
    description:
      "Address demanding process conditions with suitable instrumentation and practical engineering support.",
    focus: "Process measurement · Automation · Commissioning",
  },
];

function IndustryCard({ industry }: { industry: Industry }) {
  const Icon = industry.icon;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primaryBlue/30 hover:shadow-xl hover:shadow-slate-900/5">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <Image
          src={industry.image}
          alt={industry.imageAlt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/10"
        />
        <span className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/95 text-primaryBlue shadow-sm">
          <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
        </span>
      </div>

      <div className="flex h-full flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold leading-snug text-slate-900">
          {industry.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {industry.description}
        </p>
        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryBlue">
            Engineering focus
          </p>
          <p className="mt-1.5 text-xs leading-5 text-slate-500">
            {industry.focus}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function IndustriesWeServe() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="sectionSpacing bg-[#F7F9FC]"
    >
      <div className="customWidth mx-auto px-5 sm:px-8 lg:px-0">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primaryBlue">
              Industries we serve
            </p>
            <h2
              id="industries-heading"
              className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]"
            >
              Engineering shaped around your industry
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base lg:col-span-5 lg:pb-1">
            Every plant has different processes, equipment, and operating
            demands. We bring together automation, instrumentation, and
            engineering support to suit the work your operation needs to do.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <IndustryCard key={industry.title} industry={industry} />
          ))}
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-5 rounded-2xl border border-blue-100 bg-white p-5 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Have a specific process or project in mind?
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Talk with our team about the application, requirements, and next
              steps.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-primaryBlue/40 hover:text-primaryBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
            >
              Explore services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primaryBlue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
            >
              Discuss your project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
