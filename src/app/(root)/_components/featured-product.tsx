"use client";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import QuoteRequestModal from "../products/_components/product-modal";

interface Product {
  name: string;
  description: string;
  img: string;
  url?: string;
  category: string;
  badges?: string[];
  industry?: string;
  stars: number;
}

const products: Product[] = [
  {
    name: "Auto Control Valves",
    description: "High-precision control valves for industrial use.",
    img: "/assets/images/Valves.png",
    url: "/products/valves",
    category: "Valves",
    badges: ["In Stock", "Urgent Delivery"], // Example badges
    industry: "Oil & Gas",
    stars: 5,
  },
  {
    name: "Transmitters",
    description: "Advanced transmitters for automation.",
    img: "/assets/images/Transmitters.png",
    url: "/products/transmitters",
    category: "Transmitters",
    badges: ["In Stock"],
    industry: "Automation",
    stars: 4,
  },
  {
    name: "Gauges",
    description: "Reliable and accurate industrial gauges.",
    img: "/assets/images/Gauges.png",
    url: "/products/gauges",
    category: "Gauges",
    badges: ["In Stock"],
    industry: "Manufacturing",
    stars: 4,
  },
  {
    name: "RTDs Sensors",
    description: "Precision sensors for temperature monitoring.",
    img: "/assets/images/RTDs.png",
    url: "/products/sensors",
    category: "Sensors",
    badges: ["Urgent Delivery"],
    industry: "Chemical",
    stars: 5,
  },
  {
    name: "RTDs Sensors PT 100",
    description: "Precision sensors for temperature monitoring.",
    img: "/assets/images/RTDs.png",
    url: "/products/sensors",
    category: "Sensors",
    badges: ["In Stock"],
    industry: "Chemical",
    stars: 5,
  },
  {
    name: "Indicators",
    description: "Display meters for industrial applications.",
    img: "/assets/images/Controllers.png",
    url: "/products/indicators",
    category: "Indicators",
    badges: ["In Stock", "Urgent Delivery"],
    industry: "Electronics",
    stars: 3,
  },
];

const categories = [...new Set(products.map((p) => p.category))];

const ProductSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  const scrollContainer = (
    ref: React.RefObject<HTMLDivElement>,
    direction: "left" | "right"
  ) => {
    if (ref.current) {
      ref.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative py-20 px-4 md:px-12 bg-gradient-to-tr bg-primaryDark text-white">
      <h2 className="sectionHeading font-bold text-center tracking-tight  text-white">
        FEATURED PRODUCTS
      </h2>

      {/* Tabs */}
      <div className="relative mt-10">
        <button
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/10 backdrop-blur-md rounded-full md:hidden"
          onClick={() => scrollContainer(tabsRef, "left")}
        >
          <ChevronLeft />
        </button>

        <div
          ref={tabsRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide px-4 md:justify-center"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-500 to-primaryBlue text-white shadow-md"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <button
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/10 backdrop-blur-md rounded-full md:hidden"
          onClick={() => scrollContainer(tabsRef, "right")}
        >
          <ChevronRight />
        </button>
      </div>

      {/* Products */}
      <div
        ref={productsRef}
        className="mt-12 flex gap-8 overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-10 scrollbar-hide"
      >
        {products
          .filter((p) => p.category === activeCategory)
          .map((product, index) => (
            <div
              key={index}
              className="group relative bg-white/5 border border-white/10 backdrop-blur-lg rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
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

              {/* Product Image */}
              <div className="relative w-full h-80 overflow-hidden">
                <Image
                  src={product.img}
                  alt={product.name}
                  layout="fill"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Product Info */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold ">
                  {product.name}
                </h3>
                <p className="text-sm text-white/70 mb-2">
                  {product.description}
                </p>

                {/* {product.industry && (
                  <p className="text-xs text-cyan-300 mt-auto">
                    Industry: {product.industry}
                  </p>
                )} */}

                {/* Stars */}
                {/* <div className="flex mt-2 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={i < product.stars! ? "" : "text-gray-600"}
                    >
                      ★
                    </span>
                  ))}
                </div> */}

                {/* Button */}
                <button
                  className="mt-4 bg-gradient-to-r from-primaryBlue to-blue-600 text-white text-sm font-semibold py-2 rounded shadow hover:from-primaryBlue hover:to-blue-700"
                  onClick={() => {
                    setSelectedProduct(product);
                    setShowModal(true);
                  }}
                >
                  Request a Quote
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Modal */}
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
