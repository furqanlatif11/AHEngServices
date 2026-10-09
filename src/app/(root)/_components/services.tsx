import type { FC } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Wrench,
  ClipboardCheck,
  CircuitBoard,
  Gauge,
  LayoutPanelTop,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";

// Define TypeScript type for services
type Service = {
  title: string;
  icon: LucideIcon;
  description: string;
  link: string;
};

const services: Service[] = [
  {
    title: "System Installation",
    icon: Wrench,
    description:
      "Coordinated equipment installation, wiring, and checks around your site requirements.",
    link: "/service/installation",
  },
  {
    title: "Commissioning & Startup",
    icon: ClipboardCheck,
    description:
      "Loop checking, interlock verification and alarm testing before going live.",
    link: "/service/commissioning",
  },
  {
    title: "PLC & SCADA Systems",
    icon: CircuitBoard,
    description:
      "Control logic engineered to avoid false trips and unsafe operating states.",
    link: "/service/plc-programming",
  },
  {
    title: "Instruments & Systems",
    icon: Gauge,
    description:
      "Application-led instrumentation and control product selection.",
    link: "/service/instruments-and-systems",
  },
  {
    title: "Panel Design & Fabrication",
    icon: LayoutPanelTop,
    description:
      "Control panel layouts and assemblies aligned with project specifications.",
    link: "/service/panel-design",
  },
  {
    title: "Maintenance & Support",
    icon: LifeBuoy,
    description:
      "Troubleshooting and maintenance planning for installed control systems.",
    link: "/service/maintenance",
  },
];

const Services: FC = () => {
  return (
    <section className="sectionSpacing bg-[#F7F9FC]">
      <div className="customWidth mx-auto px-6 lg:px-0">
        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-2 text-primaryBlue"
        >
          <span className="text-xs font-semibold tracking-[0.18em] uppercase bg-blue-50 px-4 py-1 rounded-full">
            What We Do
          </span>
        </div>

        {/* Header: heading left, intro right */}
        <div
          className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end"
        >
          <h2 className="lg:col-span-7 sectionHeading">
            Complete Engineering Solutions{" "}
            <span className="sectionHeadingAccent">Under One Roof</span>
          </h2>

          <p className="lg:col-span-5 paragraph leading-relaxed lg:pb-2">
            We provide comprehensive solutions that cover every stage of your
            project lifecycle — with quality, safety and reliability at the
            core.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>

        {/* View All */}
        <div
          className="mt-10 flex justify-center"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-full border border-primaryBlue/30 bg-white px-6 py-3 text-sm font-medium text-primaryBlue shadow-sm transition hover:bg-primaryBlue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
          >
            View All Services
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

// Service Card Component
const ServiceCard: FC<{ service: Service }> = ({ service }) => {
  const Icon = service.icon;

  return (
    <div className="h-full">
      <Link
        href={service.link}
        className="group relative flex h-full flex-col items-center rounded-2xl border border-gray-200 bg-white px-5 py-8 text-center transition duration-300 hover:-translate-y-1 hover:border-primaryBlue/40 hover:shadow-lg hover:shadow-primaryBlue/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
      >
        {/* Icon */}
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primaryBlue/10 text-primaryBlue transition-colors duration-300 group-hover:bg-primaryBlue group-hover:text-white">
          <Icon className="h-7 w-7" strokeWidth={1.6} />
        </span>

        {/* Title */}
        <h3 className="mt-6 text-lg font-semibold text-gray-900 leading-snug">
          {service.title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-xs leading-relaxed text-gray-500">
          {service.description}
        </p>

        {/* Arrow */}
        <span className="mt-auto pt-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primaryBlue/30 text-primaryBlue transition-colors duration-300 group-hover:bg-primaryBlue group-hover:text-white">
            <ArrowRight className="h-4 w-4" />
          </span>
        </span>
      </Link>
    </div>
  );
};

export default Services;
