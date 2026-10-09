import { Target, Eye, type LucideIcon } from "lucide-react";

type Statement = {
  icon: LucideIcon;
  label: string;
  title: string;
  body: string;
  note: string;
};

const STATEMENTS: Statement[] = [
  {
    icon: Target,
    label: "Mission",
    title: "Reliability engineered into every system",
    body: "We deliver industrial automation and instrumentation that enhances productivity, safety and operational excellence — built for plants where interruption is expensive.",
    note: "Precision in every system",
  },
  {
    icon: Eye,
    label: "Vision",
    title: "South Asia's most trusted automation partner",
    body: "We set benchmarks in engineering quality, innovation and service — so that the systems we commission today remain dependable a decade from now.",
    note: "Engineering the future",
  },
];

export default function MissionVision() {
  return (
    <section className="sectionSpacing bg-white">
      <div className="customWidth mx-auto px-6 lg:px-0">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ── Left: framing ── */}
          <div
            className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
          >
            <div className="mb-5 flex items-center gap-2">
              <span className="block h-[2px] w-6 bg-primaryBlue" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primaryBlue">
                Why We Exist
              </span>
            </div>

            <h2 className="sectionHeading">
              Driven by purpose.
              <span className="sectionHeadingAccent block">
                Focused on impact.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-slate-500">
              Our mission and vision define how we engineer solutions today —
              and how we intend to shape industrial automation tomorrow.
            </p>
          </div>

          {/* ── Right: statements ── */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
              {STATEMENTS.map((statement) => {
                const Icon = statement.icon;

                return (
                  <article
                    key={statement.label}
                    className="group relative p-8 transition-colors duration-300 hover:bg-slate-50/70 lg:p-10"
                  >
                    {/* Accent rail — grows on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-8 h-10 w-[2px] bg-primaryBlue/70 transition-all duration-300 group-hover:h-16 lg:top-10"
                    />

                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primaryBlue/[0.08] text-primaryBlue">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                        Our {statement.label}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[21px] font-semibold leading-snug tracking-[-0.01em] text-slate-900 lg:text-2xl">
                      {statement.title}
                    </h3>

                    <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600">
                      {statement.body}
                    </p>

                    <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-primaryBlue">
                      {statement.note}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}