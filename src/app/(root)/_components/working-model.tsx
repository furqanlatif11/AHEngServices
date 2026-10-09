import Link from "next/link";
import {
  ArrowRight,
  CircuitBoard,
  ClipboardCheck,
  LifeBuoy,
  Wrench,
  type LucideIcon,
} from "lucide-react";

type ProjectPhase = {
  number: string;
  title: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
};

const PROJECT_PHASES: ProjectPhase[] = [
  {
    number: "01",
    title: "Consultation & planning",
    summary: "Understand the operation before defining the solution.",
    description:
      "We review requirements, site conditions, feasibility, safety considerations, and project priorities.",
    icon: ClipboardCheck,
    deliverables: [
      "Requirement analysis",
      "Site and feasibility review",
      "Risk and resource planning",
    ],
  },
  {
    number: "02",
    title: "System design",
    summary: "Engineer a system that fits the process.",
    description:
      "Control architecture, instrumentation, and software are designed to work together around your plant.",
    icon: CircuitBoard,
    deliverables: [
      "PLC and HMI programming",
      "SCADA integration",
      "Hardware and safety design",
    ],
  },
  {
    number: "03",
    title: "Installation & commissioning",
    summary: "Implement, test, and verify on site.",
    description:
      "We install and integrate the system, calibrate instruments, and verify operation before handover.",
    icon: Wrench,
    deliverables: [
      "Instrument calibration",
      "Field and loop testing",
      "System integration",
    ],
  },
  {
    number: "04",
    title: "Support & optimization",
    summary: "Keep performance dependable after startup.",
    description:
      "Ongoing support helps address changing needs and maintain reliable plant operation over time.",
    icon: LifeBuoy,
    deliverables: [
      "Troubleshooting support",
      "Performance optimization",
      "Maintenance and upgrades",
    ],
  },
];

export default function WorkingModel() {
  return (
    <section
      aria-labelledby="working-model-heading"
      className="sectionSpacing bg-white"
    >
      <div className="customWidth mx-auto px-5 sm:px-8 lg:px-0">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primaryBlue">
              How we work
            </p>
            <h2 id="working-model-heading" className="sectionHeading mt-4">
              From first conversation{" "}
              <span className="sectionHeadingAccent">to lasting support</span>
            </h2>
          </div>
          <p className="text-sm leading-7 text-slate-600 sm:text-base lg:col-span-5 lg:pb-1">
            A clear, collaborative process keeps engineering decisions grounded
            in your requirements—from early planning through commissioning and
            ongoing support.
          </p>
        </div>

        <ol className="mt-9 grid gap-4 sm:grid-cols-2 xl:mt-12 xl:grid-cols-4">
          {PROJECT_PHASES.map((phase) => {
            const Icon = phase.icon;

            return (
              <li
                key={phase.number}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-colors duration-200 hover:border-primaryBlue/30 hover:bg-white sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold tracking-wide text-primaryBlue">
                    {phase.number}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-primaryBlue transition-colors group-hover:bg-primaryBlue group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-900">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-700">
                  {phase.summary}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {phase.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4">
                  {phase.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primaryBlue/70"
                      />
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Planning an automation or instrumentation project?
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Share your requirements and discuss a practical way forward with
              our engineering team.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primaryBlue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
          >
            Discuss your project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
