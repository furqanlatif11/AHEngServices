"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowRight, ChevronDown, ClipboardList } from "lucide-react";
import { products, type Product } from "@/app/(root)/_components/products";
import CustomQuoteCard from "@/app/(root)/_components/CustomQuoteCard";
import ProductCard from "./product-card";
import QuoteRequestModal from "./product-modal";

const CustomQuoteForm = dynamic(
  () => import("@/app/(root)/_components/CustomQuoteForm"),
  { ssr: false },
);

const BADGE_COLORS = {
  "In Stock": "bg-emerald-50 text-emerald-800",
  "Urgent Delivery": "bg-rose-50 text-rose-800",
  "Limited Stock": "bg-amber-50 text-amber-800",
};

const PRODUCT_BY_SERIAL = new Map(products.map((product) => [product.serial, product]));

type CategorySlug =
  | "control-valves"
  | "controllers"
  | "flow-meters"
  | "gauges"
  | "indicators-&-controllers"
  | "indicators"
  | "level-sensors"
  | "positioners"
  | "pressure-switches"
  | "rtds-&-thermocouples"
  | "rtds"
  | "signal-converters"
  | "temperature-sensors"
  | "thermocouples"
  | "transmitters"
  | "valves";

interface CategoryConfig {
  title: string;
  intro: string;
  sections: {
    title: string;
    description: string;
    serials: readonly string[];
  }[];
  customQuote?: boolean;
  emptyMessage?: string;
}

const CATEGORY_CATALOG: Record<CategorySlug, CategoryConfig> = {
  "control-valves": {
    title: "Control valves",
    intro:
      "Find control valves for process flow regulation, pressure reduction, and reliable plant operation.",
    sections: [
      {
        title: "Control valve solutions",
        description: "Products for modulating and regulating process flow.",
        serials: ["PRCV-VFS-24", "CVY-28", "ACVM-29"],
      },
    ],
    customQuote: true,
  },
  controllers: {
    title: "Controllers",
    intro:
      "Explore process controllers for measurement, setpoint management, and industrial automation.",
    sections: [
      {
        title: "Process controllers",
        description: "PID and digital controller models in the current catalog.",
        serials: ["PCY-42", "PCY-43", "PCY-44", "DICH-46"],
      },
    ],
  },
  "flow-meters": {
    title: "Flow meters",
    intro:
      "Compare flow measurement equipment for process monitoring and plant utility applications.",
    sections: [
      {
        title: "Industrial flow meters",
        description: "Vortex and electromagnetic flow measurement options.",
        serials: ["VFMF-57", "EMFMS-63"],
      },
    ],
  },
  gauges: {
    title: "Pressure and temperature gauges",
    intro:
      "Browse pressure, temperature, vacuum, and compound gauges for clear local process indication.",
    sections: [
      {
        title: "Industrial gauges",
        description: "Pressure, temperature, vacuum, and compound gauge models.",
        serials: [
          "PGW-14",
          "TGW-15",
          "TGW-16",
          "TGW-17",
          "SSC GW-18",
          "SSCGW-19",
          "VPGW-20",
        ],
      },
    ],
  },
  "indicators-&-controllers": {
    title: "Indicators and controllers",
    intro:
      "Review digital indicators and process controllers for measurement display and control.",
    sections: [
      {
        title: "Process controllers",
        description: "PID and digital indicating controller models.",
        serials: ["PCY-42", "PCY-43", "PCY-44", "DICH-46"],
      },
      {
        title: "Digital indicators",
        description: "Panel and application-specific process indicators.",
        serials: ["DIMI-45", "IBWCS-47", "DIK-50", "DIS-51", "DIY-52", "DIY-53", "UMIW-71", "SITATIU-66"],
      },
    ],
  },
  indicators: {
    title: "Process indicators",
    intro:
      "Find digital and application-specific indicators for monitoring industrial process values.",
    sections: [
      {
        title: "Digital indicators",
        description: "Panel and application-specific indicator models.",
        serials: ["DIMI-45", "IBWCS-47", "DIK-50", "DIS-51", "DIY-52", "DIY-53", "UMIW-71", "SITATIU-66"],
      },
    ],
  },
  "level-sensors": {
    title: "Level measurement",
    intro:
      "Explore the listed differential-pressure level transmitter and request help matching it to your process.",
    sections: [
      {
        title: "Level transmitters",
        description: "Differential pressure measurement for level applications.",
        serials: ["DPLTY-05"],
      },
    ],
  },
  positioners: {
    title: "Valve positioners",
    intro:
      "Browse positioners for responsive control valve operation and accurate actuator positioning.",
    sections: [
      {
        title: "Electro-pneumatic positioners",
        description: "Positioner options for industrial control valves.",
        serials: ["IPPY-22", "EPPR-41", "EPPL-42", "EPPY-59", "EPPY-60"],
      },
    ],
    customQuote: true,
  },
  "pressure-switches": {
    title: "Pressure switches",
    intro:
      "Tell us about your pressure range, connection, and switching requirements so we can help identify a suitable option.",
    sections: [],
    emptyMessage:
      "Pressure switches are not currently listed in the online catalog. Contact our team for sourcing and selection support.",
  },
  "rtds-&-thermocouples": {
    title: "RTDs and thermocouples",
    intro:
      "Explore listed RTD temperature sensors and ask our team about thermocouples for your measurement point.",
    sections: [
      {
        title: "RTD temperature sensors",
        description: "PT100 RTD models from the current product catalog.",
        serials: ["RDPR-54", "RTD-TR-55", "RTDPTW-56", "RTD PT-58", "RPW-78"],
      },
    ],
    emptyMessage:
      "Thermocouples are not currently listed in the online catalog. Contact our team for available sourcing options.",
  },
  rtds: {
    title: "RTD temperature sensors",
    intro:
      "Browse PT100 RTD models and share your temperature range and insertion requirements for a product recommendation.",
    sections: [
      {
        title: "PT100 RTDs",
        description: "RTD models in the current product catalog.",
        serials: ["RDPR-54", "RTD-TR-55", "RTDPTW-56", "RTD PT-58", "RPW-78"],
      },
    ],
  },
  "signal-converters": {
    title: "Signal converters",
    intro:
      "Share your input and output signal requirements to get help identifying compatible instrumentation interfaces.",
    sections: [],
    emptyMessage:
      "Signal converters are not currently listed in the online catalog. Contact our team to discuss your application.",
  },
  "temperature-sensors": {
    title: "Temperature instruments",
    intro:
      "Compare temperature transmitters, RTDs, gauges, and handheld instruments for industrial measurement.",
    sections: [
      {
        title: "Temperature transmitters",
        description: "Transmitters for temperature measurement and control.",
        serials: ["TTY-06", "TTY-07", "TTR-08"],
      },
      {
        title: "RTD temperature sensors",
        description: "PT100 RTD models from the current product catalog.",
        serials: ["RDPR-54", "RTD-TR-55", "RTDPTW-56", "RTD PT-58", "RPW-78"],
      },
      {
        title: "Other temperature instruments",
        description: "Temperature gauges and handheld temperature guns.",
        serials: ["TGW-15", "TGW-16", "TGF-64", "TGF-65"],
      },
    ],
  },
  thermocouples: {
    title: "Thermocouples",
    intro:
      "Share the required thermocouple type, temperature range, sheath, and insertion length for sourcing support.",
    sections: [],
    emptyMessage:
      "Thermocouples are not currently listed in the online catalog. Contact our team for available sourcing options.",
  },
  transmitters: {
    title: "Pressure and process transmitters",
    intro:
      "Compare transmitters for pressure, level, and temperature measurement across industrial processes.",
    sections: [
      {
        title: "Pressure transmitters",
        description: "Pressure and differential-pressure measurement models.",
        serials: ["PTY-01", "PTY-02", "PTY-03", "DPTY-04", "VTW-09", "PRH-10", "DEPTH-11", "PTH-12", "DEPTH-13"],
      },
      {
        title: "Level transmitters",
        description: "Differential-pressure transmitter for level applications.",
        serials: ["DPLTY-05"],
      },
      {
        title: "Temperature transmitters",
        description: "Temperature transmitter models in the current catalog.",
        serials: ["TTY-06", "TTY-07", "TTR-08"],
      },
    ],
    customQuote: true,
  },
  valves: {
    title: "Industrial valves",
    intro:
      "Browse control, isolation, solenoid, and utility valve products for industrial process systems.",
    sections: [
      {
        title: "Industrial valves",
        description: "Valve models listed for flow control, isolation, and actuation.",
        serials: [
          "SSNVP-23",
          "PRCV-VFS-24",
          "SSBVK-25",
          "BVY-26",
          "BVY-27",
          "CVY-28",
          "ACVM-29",
          "LUVYT-30",
          "BVKS-31",
          "SCSVS-33",
          "SDVDH CL-34",
          "SVA-35",
          "ABVA-36",
          "PV-37",
          "PVP-38",
          "BV-39",
          "BVT-40",
          "BVK-49",
          "SSBVK-70",
          "LUVYT-79",
        ],
      },
    ],
    customQuote: true,
  },
} as const;

interface CategoryProductCatalogProps {
  category: CategorySlug;
}

function resolveProducts(serials: readonly string[]): Product[] {
  return serials
    .map((serial) => {
      const product = PRODUCT_BY_SERIAL.get(serial);
      if (!product) {
        throw new Error(`Product catalog is missing serial "${serial}"`);
      }
      return product;
    });
}

export default function CategoryProductCatalog({
  category,
}: CategoryProductCatalogProps) {
  const content = CATEGORY_CATALOG[category];
  const [visibleCounts, setVisibleCounts] = useState<Record<string, number>>({});
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const sections = content.sections.map((section) => ({
    ...section,
    products: resolveProducts(section.serials),
  }));
  const productCount = sections.reduce(
    (count, section) => count + section.products.length,
    0,
  );

  return (
    <section
      id="category-products"
      className="border-y border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mb-9 flex flex-col gap-5 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-800">
              Product category
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Explore {content.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              {content.intro}
            </p>
          </div>
          <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700">
            <ClipboardList
              size={17}
              className="text-sky-800"
              aria-hidden="true"
            />
            {productCount} {productCount === 1 ? "listed product" : "listed products"}
          </div>
        </div>

        <div className="space-y-12">
          {sections.map((section, sectionIndex) => {
            const key = `${category}-${sectionIndex}`;
            const visibleCount = visibleCounts[key] ?? 6;
            const visibleProducts = section.products.slice(0, visibleCount);

            return (
              <div key={key}>
                <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {section.title}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {section.description}
                  </p>
                </div>
                <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleProducts.map((product, index) => (
                    <ProductCard
                      key={product.serial}
                      product={product}
                      index={index}
                      badgeColors={BADGE_COLORS}
                      onRequestQuote={setSelectedProduct}
                    />
                  ))}
                  {category === "valves" && content.customQuote && (
                      <CustomQuoteCard
                        onClick={() => setShowCustomForm(true)}
                        title="Looking for a specific valve?"
                        subtitle="Send us your application and valve requirements."
                      />
                  )}
                </div>
                {section.products.length > visibleCount && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCounts((current) => ({
                        ...current,
                        [key]: visibleCount + 6,
                      }))
                    }
                    className="mx-auto mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-sky-700 hover:text-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                  >
                    Show more
                    <ChevronDown size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {content.emptyMessage && (
          <div className="rounded-2xl border border-sky-100 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Need help with this category?
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  {content.emptyMessage}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0b4b78] px-4 text-sm font-semibold text-white transition hover:bg-[#083b60]"
              >
                Contact our team
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {content.customQuote && category !== "valves" && (
          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-lg font-semibold text-slate-900">
                Need a different specification?
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Share your application details and request a custom quotation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCustomForm(true)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:border-sky-700 hover:text-sky-800"
            >
              Request a custom quote
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="mt-12 border-t border-slate-200 pt-8">
          <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">
            Explore other categories
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {(
              [
                ["Transmitters", "transmitters"],
                ["Valves", "valves"],
                ["Flow meters", "flow-meters"],
                ["Gauges", "gauges"],
                ["RTDs & thermocouples", "rtds-&-thermocouples"],
                ["Indicators & controllers", "indicators-&-controllers"],
              ] as const
            )
              .filter(([, slug]) => slug !== category)
              .map(([label, slug]) => (
                <Link
                  key={slug}
                  href={`/products/${slug}`}
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-700 hover:text-sky-800"
                >
                  {label}
                </Link>
              ))}
          </div>
        </div>
      </div>

      {selectedProduct && (
        <QuoteRequestModal
          showModal
          selectedProduct={selectedProduct}
          closeModal={() => setSelectedProduct(null)}
        />
      )}
      {showCustomForm && (
        <CustomQuoteForm onClose={() => setShowCustomForm(false)} />
      )}
    </section>
  );
}
