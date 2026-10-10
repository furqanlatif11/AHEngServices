"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
} from "lucide-react";
import { products, type Product } from "../../_components/products";
import QuoteRequestModal from "./product-modal";

const CATEGORIES = [
  {
    label: "Transmitters",
    href: "/products/transmitters",
    image: "/assets/images/LT_navImage.png",
    description: "Pressure, level and temperature measurement",
  },
  {
    label: "Gauges",
    href: "/products/gauges",
    image: "/assets/images/GUG_navImage.png",
    description: "Pressure and differential indication",
  },
  {
    label: "Flow meters",
    href: "/products/flow-meters",
    image: "/assets/images/FM_navImage.png",
    description: "Reliable flow measurement solutions",
  },
  {
    label: "Valve positioners",
    href: "/products/positioners",
    image: "/assets/images/PS_navImage.png",
    description: "Accurate valve positioning and control",
  },
  {
    label: "RTDs & thermocouples",
    href: "/products/rtds-&-thermocouples",
    image: "/assets/images/RTD_navImage.png",
    description: "Temperature sensing for industrial systems",
  },
  {
    label: "Indicators & controllers",
    href: "/products/indicators-&-controllers",
    image: "/assets/images/CT_navImage.png",
    description: "Process display and control equipment",
  },
  {
    label: "Industrial valves",
    href: "/products/valves",
    image: "/assets/images/CV_navImage.png",
    description: "Process isolation and flow control",
  },
];

const FEATURED_SERIALS = ["PTY-01", "TGW-17", "SVC-21", "BVY-26"];
const INITIAL_PRODUCT_COUNT = 8;

function getProductSearchText(product: Product) {
  return [
    product.name,
    product.serial,
    product.brand,
    product.category,
    product.description,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function getShortDescription(description?: string) {
  if (!description) return "Contact our team for specifications and availability.";
  const firstLine = description.split("\n").find((line) => line.trim());
  return firstLine?.replace(/^[^:]+:\s*/, "").trim() || description;
}

export default function ProductCatalogLanding() {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_PRODUCT_COUNT);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = useMemo(() => {
    const featured = FEATURED_SERIALS.map((serial) =>
      products.find((product) => product.serial === serial),
    ).filter((product): product is Product => Boolean(product));
    return featured.length ? featured : products.slice(0, 4);
  }, []);

  const matchingProducts = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    if (!normalized) return [];
    return products.filter((product) =>
      getProductSearchText(product).includes(normalized),
    );
  }, [search]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setVisibleCount(INITIAL_PRODUCT_COUNT);
  };

  const openWhatsApp = (product: Product) => {
    const message = `Hello, I am interested in ${product.name} (${product.serial}). Please share pricing, availability, and delivery information.`;
    window.open(
      `https://wa.me/923218468477?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const visibleProducts = matchingProducts.slice(0, visibleCount);

  return (
    <div className="bg-white">
      <section className="relative isolate overflow-hidden bg-[#071b31] text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/assets/images/ProductHeader.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071b31] via-[#071b31]/95 to-[#0c3152]/70" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:px-10 lg:py-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Industrial instrumentation & automation
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-[3.65rem]">
              The right instruments for{" "}
              <span className="text-sky-300">better process control.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Source measurement and control equipment for your plant, with
              practical product guidance and quotation support from our
              engineering team.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#product-categories"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
              >
                Explore product categories
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Talk to an engineer
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
              {["Application-focused selection", "Quotation support", "Delivery coordination"].map(
                (item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Check size={15} className="text-sky-300" aria-hidden="true" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] border border-white/10" />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-900">
                <Image
                  src="/assets/images/LT_navImage.png"
                  alt="Industrial pressure transmitter"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 440px"
                  className="object-contain p-5"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-3 py-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-sky-200">
                    Instrumentation for industry
                  </p>
                  <p className="mt-1 text-lg font-semibold">Built around your process</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-200">
                  <SlidersHorizontal size={20} aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="product-categories"
        className="scroll-mt-24 border-b border-slate-100 bg-slate-50/80"
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-700">
                Browse by application
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Find your product category
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                Explore core instruments and control equipment by the job they
                do in your process.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
            >
              Need help choosing?
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="group flex min-h-28 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <span className="relative h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-slate-50">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="72px"
                    className="object-contain p-2"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-900 transition group-hover:text-blue-700">
                    {category.label}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">
                    {category.description}
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-700"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-700">
              Product selection
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {search.trim() ? "Matching products" : "Featured instruments"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
              {search.trim()
                ? `${matchingProducts.length} matching product${matchingProducts.length === 1 ? "" : "s"} in our catalog`
                : "A selection of frequently requested products. Ask us about specifications, availability, and alternatives."}
            </p>
          </div>
          <label className="relative block w-full lg:max-w-sm">
            <span className="sr-only">Search products by name, brand, or serial</span>
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search products, brands, serials..."
              className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            />
          </label>
        </div>

        {search.trim() ? (
          matchingProducts.length ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {visibleProducts.map((product) => (
                  <ProductTile
                    key={product.serial}
                    product={product}
                    onQuote={() => setSelectedProduct(product)}
                    onWhatsApp={() => openWhatsApp(product)}
                  />
                ))}
              </div>
              {visibleCount < matchingProducts.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((count) => count + INITIAL_PRODUCT_COUNT)}
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                  >
                    Show more products
                    <ChevronDown size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
              <Search className="mx-auto text-slate-400" size={24} aria-hidden="true" />
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                No matching products found
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
                Try another product name, brand, or serial number, or ask our
                team to help source the right instrument.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Ask our team
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductTile
                key={product.serial}
                product={product}
                onQuote={() => setSelectedProduct(product)}
                onWhatsApp={() => openWhatsApp(product)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-slate-100 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-10">
          <TrustPoint
            icon={SlidersHorizontal}
            title="Selection support"
            text="Share your process requirements and get help narrowing down suitable options."
          />
          <TrustPoint
            icon={ShieldCheck}
            title="Specification-led"
            text="Discuss ranges, connections, signals, materials, and other application details."
          />
          <TrustPoint
            icon={Truck}
            title="Delivery coordination"
            text="Confirm availability and delivery expectations with our team before ordering."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0b2744] px-6 py-8 text-white sm:px-10 sm:py-10 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-300">
              Need a recommendation?
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Let&apos;s specify the right instrument.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              Tell us about your process, measurement range, and installation
              requirements. We&apos;ll help you take the next step.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0b2744] transition hover:bg-sky-50"
          >
            Request product guidance
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {selectedProduct && (
        <QuoteRequestModal
          showModal
          selectedProduct={selectedProduct}
          closeModal={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

function ProductTile({
  product,
  onQuote,
  onWhatsApp,
}: {
  product: Product;
  onQuote: () => void;
  onWhatsApp: () => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50 p-4">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
            className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Product image coming soon
          </div>
        )}
        {product.deliveryStatus?.length ? (
          <span className="absolute left-3 top-3 rounded-full border border-emerald-200 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 shadow-sm">
            {product.deliveryStatus[0]}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          {product.brand ? (
            <span className="truncate text-xs font-medium text-slate-500">
              {product.brand}
            </span>
          ) : (
            <span className="text-xs font-medium text-slate-400">Instrument</span>
          )}
          <span className="shrink-0 rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] font-medium text-slate-600">
            {product.serial}
          </span>
        </div>
        <h3 className="text-base font-semibold leading-6 text-slate-900">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-5 text-slate-600">
          {getShortDescription(product.description)}
        </p>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <button
            type="button"
            onClick={onQuote}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-blue-700 px-3 text-xs font-semibold text-white transition hover:bg-blue-800"
          >
            Request quote
          </button>
          <button
            type="button"
            onClick={onWhatsApp}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
          >
            WhatsApp
          </button>
        </div>
      </div>
    </article>
  );
}

function TrustPoint({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof SlidersHorizontal;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
      </div>
    </div>
  );
}
