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
    infinite: filteredProducts.length > 3,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="w-full bg-primaryDark text-white py-20 px-4 md:px-12">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Featured Products
      </h2>

      <div className="grid md:grid-cols-12 gap-8">
        {/* Category Tabs */}
        <div className="md:col-span-3">
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible scrollbar-hide">
            {categorySerials.map(({ name }) => (
              <button
                key={name}
                onClick={() => setActiveCategory(name)}
                className={`whitespace-nowrap flex items-center justify-between px-5 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeCategory === name
                    ? "bg-gradient-to-r from-blue-500 to-primaryBlue text-white shadow"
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
        <div className="md:col-span-9">
          {filteredProducts.length > 0 ? (
            filteredProducts.length > 3 ? (
              <Slider {...sliderSettings}>
                {filteredProducts.map((product, index) => (
                  <div key={index} className="px-2">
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
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={index}
                    product={product}
                    onRequestQuote={() => {
                      setSelectedProduct(product);
                      setShowModal(true);
                    }}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="text-center text-white/70 py-10">
              No products found in this category.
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
    </section>
  );
};

export default ProductSection;

// Subcomponent for cleaner layout
const ProductCard: React.FC<{
  product: Product;
  onRequestQuote: () => void;
}> = ({ product, onRequestQuote }) => (
  <div className="group relative bg-white/5 border border-white/10 backdrop-blur-lg rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
    {/* Badges */}
    {product.badges && (
      <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-2">
        {product.badges.map((badge, i) => (
          <span
            key={i}
            className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-xs font-bold text-black px-2 py-1 rounded-full shadow"
          >
            {badge}
          </span>
        ))}
      </div>
    )}

    {/* Image */}
    <div className="relative w-full h-64 overflow-hidden">
      <Image
          src={product.imageUrl ?? "/placeholder.jpg"}
        alt={product.name}
        layout="fill"
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    {/* Content */}
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-xl h-20 font-semibold">{product.name}</h3>
      <p className="text-sm text-white/70 mb-2">{product.description}</p>

      <button
        className="mt-auto bg-gradient-to-r from-primaryBlue to-blue-600 text-white text-sm font-semibold py-2 rounded shadow hover:from-primaryBlue hover:to-blue-700"
        onClick={onRequestQuote}
      >
        Request a Quote
      </button>
    </div>
  </div>
);
