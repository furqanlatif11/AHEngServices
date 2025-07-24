"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import QuoteRequestModal from "../products/_components/product-modal";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Product } from "./products";
import { getProductsBySerials } from "./getProductsBySerials";

// Define categories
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
    serials: ["SSBVK-25", "BVY-26", "BVY-27", "BVY-27", "CVY-28", "ACVM-29"],
  },
  {
    name: "Controllers",
    serials: ["PCY-43", "PCY-44", "UMIW-71", "IBWCS-47"],
  },
  { name: "Positioners", serials: ["EPPR-41", "EPPL-42"] },
  { name: "RTDs", serials: ["RDPR-54", "RTD-TR-55", "RTDPTW-56"] },
  { name: "Flow Meters", serials: ["VFMF-57", "EMFMS-63"] },
];

const ProductSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(categorySerials[0].name);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);

  const currentSerials =
    categorySerials.find((c) => c.name === activeCategory)?.serials || [];

  const filteredProducts = useMemo(
    () => getProductsBySerials(currentSerials),
    [activeCategory]
  );

  const sliderSettings = {
    dots: true,
    infinite: filteredProducts.length > 1,
    speed: 500,
    slidesToShow: Math.min(3, filteredProducts.length),
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: Math.min(3, filteredProducts.length),
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(2, filteredProducts.length),
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: Math.min(2, filteredProducts.length),
          slidesToScroll: 1,
          dots: true,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: true,
        },
      },
    ],
  };

  return (
    <section className="w-full bg-primaryDark text-white py-12 sm:py-16 lg:py-20 px-3 sm:px-4 md:px-6 lg:px-12">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 lg:mb-12 px-2">
        Featured Products
      </h2>

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Category Tabs */}
        <div className="lg:col-span-3">
          {/* Mobile: Horizontal scroll */}
          <div className="flex lg:hidden gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categorySerials.map(({ name }) => (
              <button
                key={name}
                onClick={() => setActiveCategory(name)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === name
                    ? "bg-gradient-to-r from-blue-500 to-primaryBlue text-white shadow-lg"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          {/* Desktop: Vertical stack */}
          <div className="hidden lg:flex flex-col gap-3">
            {categorySerials.map(({ name }) => (
              <button
                key={name}
                onClick={() => setActiveCategory(name)}
                className={`flex items-center justify-between px-5 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === name
                    ? "bg-gradient-to-r from-blue-500 to-primaryBlue text-white shadow-lg"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <span>{name}</span>
                {activeCategory === name && (
                  <ChevronRight className="ml-2 w-4 h-4" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards */}
        <div className="lg:col-span-9">
          {filteredProducts.length > 0 ? (
            <>
              {/* Use slider on all screen sizes for consistent experience */}
              <div className="product-slider">
                <Slider {...sliderSettings}>
                  {filteredProducts.map((product, index) => (
                    <div key={index} className="px-1 sm:px-2">
                      <ProductCard
                        product={product}
                        onRequestQuote={() => {
                          setSelectedProduct(product);
                          setShowModal(true);
                        }}
                      />
                    </div>
                  ))}
                </Slider>
              </div>
            </>
          ) : (
            <div className="text-center text-white/70 py-10 px-4">
              <p className="text-base sm:text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </div>

      {/* Quote Modal */}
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

      <style jsx global>{`
        .product-slider .slick-dots {
          bottom: -40px;
        }
        
        .product-slider .slick-dots li button:before {
          color: rgba(255, 255, 255, 0.5);
          font-size: 8px;
        }
        
        .product-slider .slick-dots li.slick-active button:before {
          color: white;
        }
        
        @media (max-width: 640px) {
          .product-slider .slick-dots {
            bottom: -30px;
          }
          
          .product-slider .slick-dots li {
            margin: 0 2px;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductSection;

// Enhanced ProductCard component for better mobile responsiveness
const ProductCard: React.FC<{
  product: Product;
  onRequestQuote: () => void;
}> = ({ product, onRequestQuote }) => (
  <div className="group relative bg-white/5 border border-white/10 backdrop-blur-lg rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full mx-1">
    {/* Badges */}
    {product.badges && (
      <div className="absolute top-2 sm:top-3 left-2 sm:left-3 z-10 flex flex-wrap gap-1 sm:gap-2">
        {product.badges.map((badge, i) => (
          <span
            key={i}
            className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-xs font-bold text-black px-2 py-1 rounded-full shadow text-[10px] sm:text-xs"
          >
            {badge}
          </span>
        ))}
      </div>
    )}

    {/* Image */}
    <div className="relative w-full h-80 sm:h-80 md:h-80 overflow-hidden">
      <Image
        src={product.imageUrl ?? "/placeholder.jpg"}
        alt={product.name}
        layout="fill"
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    {/* Content */}
    <div className="p-3 sm:p-4 flex flex-col flex-grow">
      <h3 className="text-lg sm:text-xl font-semibold mb-2 line-clamp-2 min-h-[3rem] sm:min-h-[4rem]">
        {product.name}
      </h3>
      <p className="text-xs sm:text-sm text-white/70 mb-3 sm:mb-4 line-clamp-2 flex-grow">
        {product.description}
      </p>

      <button
        className="w-full bg-gradient-to-r from-primaryBlue to-blue-600 text-white text-xs sm:text-sm font-medium py-2 sm:py-2.5 rounded-full shadow hover:from-primaryBlue hover:to-blue-700 transition-all duration-200 active:scale-95"
        onClick={onRequestQuote}
      >
        Request a Quote
      </button>
    </div>
  </div>
);