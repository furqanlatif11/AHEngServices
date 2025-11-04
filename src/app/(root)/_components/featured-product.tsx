// FeaturedProductsSpotlight.tsx
"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Slider from "react-slick";
import { motion, AnimatePresence } from "framer-motion";
// TypeScript doesn't have type declarations for these side-effect CSS imports,
// suppress the error since these are global styles provided by the package.
//  @ts-expect-error suspense option not yet typed in Next.js dynamic imports
import "slick-carousel/slick/slick.css";
//  @ts-expect-error suspense option not yet typed in Next.js dynamic imports
import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

import QuoteRequestModal from "../products/_components/product-modal";
import { Product } from "./products";
import { getProductsBySerials } from "./getProductsBySerials";

/* ---------------------------
  Category definitions — change / extend as needed
----------------------------*/
const categorySerials: { name: string; serials: string[] }[] = [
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
];

/* ---------------------------
  Utility: Framer variants
----------------------------*/
const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
  exit: { opacity: 0, y: -20, scale: 0.98, transition: { duration: 0.35 } },
};

const textItem = {
  hidden: { opacity: 0, y: 8 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.45, ease: "easeOut" },
  }),
};

/* ---------------------------
  Main Component
----------------------------*/
const FeaturedProductsSpotlight: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(categorySerials[0].name);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef<Slider | null>(null);

  const currentSerials =
    categorySerials.find((c) => c.name === activeCategory)?.serials || [];

  // products come from your central product store by serials
  const filteredProducts = useMemo(
    () => getProductsBySerials(currentSerials),
    [activeCategory]
  );

  // Slick config tuned for single centered spotlight
  const sliderSettings = {
    dots: true,
    infinite: filteredProducts.length > 1,
    speed: 650,
    autoplay: false,
    centerMode: true,
    centerPadding: "160px", // big padding on desktop to show spotlight
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (_: number, next: number) => setActiveSlide(next),
    responsive: [
      {
        breakpoint: 1280,
        settings: { centerPadding: "120px" },
      },
      {
        breakpoint: 1024,
        settings: { centerPadding: "80px" },
      },
      {
        breakpoint: 768,
        settings: {
          centerPadding: "40px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          centerPadding: "24px",
        },
      },
    ],
  };

  return (
    <section className="relative py-12 md:py-16 lg:py-20 px-4 md:px-8 lg:px-12">
      {/* Outer dashboard panel */}
      <div className="customWidth  rounded-3xl overflow-hidden border border-white/6 bg-primaryBlue shadow-2xl p-6 md:p-8 lg:p-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 mb-8">
          <div className="text-left">
            <h3 className="text-white sectionHeading font-extrabold">
              Featured Products
            </h3>
            <p className="text-sm text-white/70 mt-1 max-w-xl">
              Explore our top industrial solutions — spotlight view for detailed
              inspection. Filter categories to discover relevant products.
            </p>
          </div>

          {/* Controls (desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <button
              aria-label="Prev"
              onClick={() => sliderRef.current?.slickPrev()}
              className="p-2 rounded-full bg-white/6 hover:bg-white/10 transition"
            >
              <ChevronLeft className="w-5 h-5 text-white/90" />
            </button>
            <button
              aria-label="Next"
              onClick={() => sliderRef.current?.slickNext()}
              className="p-2 rounded-full bg-white/6 hover:bg-white/10 transition"
            >
              <ChevronRight className="w-5 h-5 text-white/90" />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 md:gap-3 justify-start">
            {categorySerials.map(({ name }) => {
              const active = name === activeCategory;
              return (
                <button
                  key={name}
                  onClick={() => {
                    setActiveCategory(name);
                    // reset slide index when category changes
                    setTimeout(() => {
                      sliderRef.current?.slickGoTo(0);
                    }, 40);
                  }}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition ${
                    active
                      ? "bg-white text-primaryBlue shadow"
                      : "bg-white/6 text-white/75 hover:bg-white/10"
                  }`}
                >
                  {name}
                  {active && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-blue-400 rounded" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spotlight area */}
        <div className="relative">
          {/* radial spotlight effect behind slides */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 w-[720px] h-[420px] rounded-2xl"
            style={{
              filter: "blur(80px)",
              background:
                "radial-gradient(closest-side, rgba(59,130,246,0.16), transparent 40%)",
              zIndex: 0,
            }}
          />

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory} // re-mounts when category changes for fresh animation
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45 }}
              >
                {filteredProducts.length > 0 ? (
                  <Slider ref={(c) => { sliderRef.current = c; }} {...sliderSettings}>
                    {filteredProducts.map((product, idx) => {
                      // compute whether this slide is the active/centered
                      const isActive = idx === activeSlide;

                      return (
                        <div key={product.serial} className="px-2 md:px-4">
                          <motion.div
                            variants={cardVariants}
                            initial="hidden"
                            animate={isActive ? "visible" : "hidden"}
                            exit="exit"
                            className="relative rounded-2xl overflow-hidden"
                          >
                            <SpotlightCard
                              product={product}
                              isActive={isActive}
                              onRequestQuote={() => {
                                setSelectedProduct(product);
                                setShowModal(true);
                              }}
                            />
                          </motion.div>
                        </div>
                      );
                    })}
                  </Slider>
                ) : (
                  <div className="py-12 text-center text-white/70">
                    No products found in this category.
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots area styling: placed below slider */}
          <div className="mt-6">
            {/* slick renders dots automatically; we style via global style below */}
          </div>
        </div>
      </div>

      {/* Quote modal */}
      {showModal && selectedProduct && (
        <QuoteRequestModal
          showModal={showModal}
          selectedProduct={selectedProduct}
          closeModal={() => {
            setShowModal(false);
            setSelectedProduct(null);
          }}
        />
      )}

      {/* local styles for slick dots and small responsive tweaks */}
      <style jsx global>{`
        .slick-slider {
          /* allow smooth cropping of center-mode slides */
        }
        .slick-dots {
          display: flex !important;
          justify-content: center;
          gap: 8px;
          padding: 0;
        }
        .slick-dots li {
          width: 8px;
          height: 8px;
          margin: 0 4px;
        }
        .slick-dots li button:before {
          font-size: 8px;
          color: rgba(255, 255, 255, 0.28);
          opacity: 1;
        }
        .slick-dots li.slick-active button:before {
          color: white;
        }

        /* center mode slide clipping fix on small screens */
        @media (max-width: 768px) {
          .slick-list {
            padding: 0 8px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturedProductsSpotlight;

/* ---------------------------
  Spotlight Card — large centered product presentation
----------------------------*/
const SpotlightCard: React.FC<{
  product: Product;
  isActive: boolean;
  onRequestQuote: () => void;
}> = ({ product, isActive, onRequestQuote }) => {
  return (
    <div className="relative w-full flex items-center justify-center">
      {/* Card shell */}
      <div
        className={`relative w-full md:w-[880px] lg:w-[980px] mx-auto rounded-2xl overflow-hidden border border-white/6 bg-gradient-to-b from-white/3 to-transparent shadow-lg`}
        style={{ backgroundBlendMode: "overlay" }}
      >
        {/* Left: large image / right: info on desktop.
            On mobile it stacks vertically. */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image area */}
          <div className="col-span-7 md:col-span-6 relative h-64 md:h-[420px]">
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent z-0" />
            <Image
              src={product.imageUrl ?? "/placeholder.jpg"}
              alt={product.name}
              fill
              sizes="(min-width:1024px) 60vw, (min-width:640px) 80vw, 100vw"
              className={`object-cover transition-transform duration-700 ${
                isActive ? "scale-100" : "scale-95 blur-[.2px]"
              }`}
            />
            {/* subtle label in corner */}
            <div className="absolute top-4 left-4 bg-white text-primaryBlue px-3 py-1 rounded-full text-xs font-semibold">
              {product.serial }
            </div>
          </div>

          {/* Info area */}
          <div className="col-span-5 md:col-span-6 p-6 md:p-10 flex flex-col justify-between bg-gradient-to-r from-transparent to-black/10">
            <div>
              <motion.h4
                initial="hidden"
                animate={isActive ? "visible" : "hidden"}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                className="text-white text-xl md:text-2xl font-bold leading-tight"
              >
                {product.name}
              </motion.h4>

              <motion.p
                initial="hidden"
                animate={isActive ? "visible" : "hidden"}
                variants={textItem}
                custom={0.08}
                className="text-white/80 mt-3 text-sm md:text-base "
              >
                {product.description}
              </motion.p>

              <div className="mt-4 flex flex-wrap gap-2">
                {product.brand && (
                  <span className="text-xs px-2 py-1 rounded-full bg-white text-black">
                    {product.brand}
                  </span>
                )}
                {product.industry && (
                  <span className="text-xs px-2 py-1 rounded-full bg-white text-black">
                    {product.industry}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-4 flex gap-3 items-center">
              <button
                onClick={() => onRequestQuote()}
                className="rounded-full bg-white text-primaryBlue px-4 py-2 text-sm font-semibold shadow hover:bg-white/70 transition"
              >
                Request Quote
              </button>

             
            </div>
          </div>
        </div>
      </div>

      {/* subtle spotlight ring when active */}
      {isActive && (
        <div
          aria-hidden
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[520px] h-12 rounded-full pointer-events-none"
          style={{
            filter: "blur(30px)",
            background:
              "linear-gradient(90deg, rgba(59,130,246,0.12), rgba(99,102,241,0.06), transparent)",
            zIndex: -1,
          }}
        />
      )}
    </div>
  );
};
