"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";

import { products as allProducts, Product as ProductType } from "./products";
const ProductModal = dynamic(() => import("../products/_components/product-modal"), { ssr: false });
// Modal + quote form load on first open, not with the page.

/* ---------------------------------- Types --------------------------------- */

export type UIProduct = ProductType & {
  specifications?: string[];
  features?: string[];
  applications?: string[];
  img?: string;
};

const FALLBACK_IMAGE = "/assets/images/Transmitters.png";
const WHATSAPP_NUMBER = "923218468477";
const CARD_GAP = 20; // matches gap-5
const AUTO_ADVANCE_MS = 4500;

/* ---------------------------------- Data ---------------------------------- */

const CATEGORIES = [
  {
    name: "Transmitters",
    serials: [
      "PTY-03",
      "PTY-01",
      "PTY-02",
      "DPTY-04",
      "DPLTY-05",
      "TTY-06",
      "TTY-07",
      "TTR-08",
    ],
  },
  { name: "Gauges", serials: ["PGW-14", "TGW-15", "SSCGW-19", "VPGW-20"] },
  {
    name: "Valves",
    serials: ["SSBVK-25", "BVY-26", "BVY-27", "CVY-28", "ACVM-29"],
  },
  { name: "Controllers", serials: ["PCY-43", "PCY-44", "UMIW-71", "IBWCS-47"] },
  { name: "Flow Meters", serials: ["VFMF-57", "EMFMS-63"] },
  { name: "Positioners", serials: ["EPPY-59", "EPPY-60"] },
];

/* Index once, then look up by key — avoids a full scan per serial */
const PRODUCT_INDEX = new Map<string, ProductType>(
  allProducts.flatMap((product) =>
    product.serial ? [[product.serial.toUpperCase(), product]] : [],
  ),
);

const getProductsBySerials = (serials: string[]): UIProduct[] =>
  serials.map((serial) => {
    const found = PRODUCT_INDEX.get(serial.toUpperCase());

    if (!found) {
      return {
        serial,
        name: serial,
        description: "Details coming soon.",
        imageUrl: FALLBACK_IMAGE,
      } as UIProduct;
    }

    return {
      ...found,
      imageUrl:
        found.imageUrl || (found as UIProduct).img || FALLBACK_IMAGE,
    } as UIProduct;
  });

/* -------------------------------- Section --------------------------------- */

const FeaturedProducts: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].name);
  const [modalProduct, setModalProduct] = useState<UIProduct | null>(null);
  const [modalMode, setModalMode] = useState<"details" | "quote">("details");
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState({ width: 30, offset: 0 });

  const items = useMemo(() => {
    const category = CATEGORIES.find((c) => c.name === activeCategory);
    return getProductsBySerials(category?.serials ?? []);
  }, [activeCategory]);

  /* Body scroll lock while a modal is open */
  useEffect(() => {
    if (!modalProduct) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [modalProduct]);

  /* Only tick the timer while the slider is on screen */
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /* Progress bar tracks real scroll position */
  const updateProgress = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    const width = Math.min(1, el.clientWidth / el.scrollWidth) * 100;
    const ratio = max > 0 ? el.scrollLeft / max : 0;

    setProgress({ width, offset: ratio * (100 - width) });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateProgress]);

  /* Reset to the first card whenever the category changes */
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "auto" });
    updateProgress();
  }, [activeCategory, updateProgress]);

  const scrollByCard = useCallback((direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;

    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + CARD_GAP : 280;
    const max = el.scrollWidth - el.clientWidth;

    if (direction === 1 && el.scrollLeft >= max - 8) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: max, behavior: "smooth" });
    } else {
      el.scrollBy({ left: step * direction, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (!inView || paused || modalProduct) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const id = setInterval(() => scrollByCard(1), AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [inView, paused, modalProduct, scrollByCard]);

  const openModal = (product: UIProduct, mode: "details" | "quote") => {
    setModalProduct(product);
    setModalMode(mode);
  };

  return (
    <>
      <section ref={sectionRef} className="bg-[#F7F9FC] py-16 lg:py-20">
        <div className="customWidth mx-auto px-6 lg:px-0">
          {/* ── Header ── */}
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-2">
              <span className="block h-[2px] w-6 bg-primaryBlue" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primaryBlue">
                Featured Products
              </span>
            </div>

            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-slate-900">
              Instruments selected for
              <span className="text-primaryBlue"> real plant conditions</span>
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
              Browse by category, open any item for full specifications, or
              request a quote directly.
            </p>
          </div>

          {/* ── Category tabs ── */}
          <div
            role="tablist"
            aria-label="Product categories"
            className="mt-8 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map(({ name }) => {
              const active = name === activeCategory;

              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(name)}
                  className={`flex-none rounded-full border px-4 py-2 text-[13px]  transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2 ${
                    active
                      ? "border-primaryBlue bg-primaryBlue text-white font-semibold"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>

          {/* ── Slider ── */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onPointerDown={() => setPaused(true)}
          >
            <div
              ref={trackRef}
              className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((product, index) => (
                <ProductCard
                  key={product.serial}
                  product={product}
                  priority={index < 3}
                  onDetails={() => openModal(product, "details")}
                  onQuote={() => openModal(product, "quote")}
                />
              ))}
            </div>

            {/* Progress bar + arrows */}
            <div className="mt-6 flex items-center justify-between gap-6">
              <div className="h-[3px] w-1/2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-primaryBlue transition-[margin,width] duration-200 ease-out"
                  style={{
                    width: `${progress.width}%`,
                    marginLeft: `${progress.offset}%`,
                  }}
                />
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  aria-label="Previous products"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-primaryBlue hover:bg-primaryBlue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  aria-label="Next products"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-primaryBlue hover:bg-primaryBlue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* {modalProduct && (
        <ProductModal
          product={modalProduct}
          initialView={modalMode}
          onClose={() => setModalProduct(null)}
        />
      )} */}
    </>
  );
};

/* --------------------------------- Card ----------------------------------- */

const ProductCard: React.FC<{
  product: UIProduct;
  priority: boolean;
  onDetails: () => void;
  onQuote: () => void;
}> = ({ product, priority, onDetails, onQuote }) => {
  const openWhatsApp = () => {
    const message = [
      "Hello, I'm interested in the following product:",
      "",
      `Product: ${product.name}`,
      product.serial ? `Serial: ${product.serial}` : "",
      product.brand ? `Brand: ${product.brand}` : "",
      "",
      "Please share pricing, availability and delivery timeline.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <article className="group flex w-[248px] flex-none snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primaryBlue/40 hover:shadow-lg hover:shadow-slate-900/5 sm:w-[264px]">
      {/* Image + title open the details view */}
      <button
        type="button"
        onClick={onDetails}
        className="flex flex-1 flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primaryBlue"
      >
        <div className="relative h-56 w-full overflow-hidden bg-slate-50">
          <Image
            src={product.imageUrl || FALLBACK_IMAGE}
            alt={product.name}
            fill
            loading={priority ? "eager" : "lazy"}
            className="object-cover  transition-transform duration-500 ease-out group-hover:scale-105 "
          />

          
        </div>

        <div className="flex flex-1 flex-col p-5">
          {(product.brand || product.industry) && (
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {product.brand && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px]  text-slate-600">
                  {product.brand}
                </span>
              )}
              {product.industry && (
                <span className="rounded-md bg-primaryBlue/[0.08] px-2 py-0.5 text-[10px]  text-primaryBlue">
                  {product.industry}
                </span>
              )}
            </div>
          )}

          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-slate-900 transition-colors group-hover:text-primaryBlue">
            {product.name}
          </h3>

          <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-slate-500">
            {product.description}
          </p>
        </div>
      </button>

      {/* Actions */}
      <div className="flex items-center gap-2 border-t border-slate-100 p-4">
        <button
          type="button"
          onClick={onQuote}
          className="flex-1 rounded-lg bg-primaryBlue py-2.5 text-[12.5px] font-bold text-white transition-colors hover:bg-primaryBlue/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
        >
          Request quote
        </button>

        <button
          type="button"
          onClick={openWhatsApp}
          aria-label={`Chat on WhatsApp about ${product.name}`}
          title="Chat on WhatsApp"
          className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg border border-emerald-200 text-emerald-600 transition-colors hover:bg-emerald-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
};

export default FeaturedProducts;