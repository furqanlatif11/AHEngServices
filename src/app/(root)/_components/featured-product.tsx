"use client";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";

interface Product {
  title: string;
  description: string;
  img: string;
  url: string;
  category: string;
}

interface Product {
  title: string;
  description: string;
  img: string;
  url: string;
  category: string;
  badges?: string[]; // Optional array of badges
  industry: string;
  stars: number; // Number of stars (1-5)
}

const products: Product[] = [
  {
    title: "Auto Control Valves",
    description: "High-precision control valves for industrial use.",
    img: "/assets/images/Valves.png",
    url: "/products/valves",
    category: "Valves",
    badges: ["In Stock", "Urgent Delivery"], // Example badges
    industry: "Oil & Gas",
    stars: 5,
  },
  {
    title: "Transmitters",
    description: "Advanced transmitters for automation.",
    img: "/assets/images/Transmitters.png",
    url: "/products/transmitters",
    category: "Transmitters",
    badges: ["In Stock"],
    industry: "Automation",
    stars: 4,
  },
  {
    title: "Gauges",
    description: "Reliable and accurate industrial gauges.",
    img: "/assets/images/Gauges.png",
    url: "/products/gauges",
    category: "Gauges",
    badges: ["In Stock"],
    industry: "Manufacturing",
    stars: 4,
  },
  {
    title: "RTDs Sensors",
    description: "Precision sensors for temperature monitoring.",
    img: "/assets/images/RTDs.png",
    url: "/products/sensors",
    category: "Sensors",
    badges: ["Urgent Delivery"],
    industry: "Chemical",
    stars: 5,
  },
  {
    title: "RTDs Sensors PT 100",
    description: "Precision sensors for temperature monitoring.",
    img: "/assets/images/RTDs.png",
    url: "/products/sensors",
    category: "Sensors",
    badges: ["In Stock"],
    industry: "Chemical",
    stars: 5,
  },
  {
    title: "Indicators",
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

const ProductCard: React.FC<{
  product: Product;
  onRequestQuote: () => void;
}> = ({ product, onRequestQuote }) => {
  // const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="border rounded-lg p-5 shadow-lg bg-white relative min-w-[250px] md:w-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Badges */}
      {product.badges && product.badges.length > 0 && (
        <div className="absolute top-2 left-2 flex space-x-2">
          {product.badges.map((badge, index) => (
            <span
              key={index}
              className={`text-xs font-semibold px-2 py-1 rounded ${
                badge === "In Stock"
                  ? "bg-green-500 text-white"
                  : badge === "Urgent Delivery"
                  ? "bg-yellow-500 text-white"
                  : "bg-red-500 text-white"
              }`}
            >
              {badge}
            </span>
          ))}
        </div>
      )}

      {/* Product Image */}
      <Image
        src={product.img}
        alt={product.title}
        className="w-full h-72 object-cover rounded-md mb-4"
        width={500}
        height={500}
      />

      {/* Product Details */}
      <h3 className="font-semibold text-lg">{product.title}</h3>
      <p className="text-sm text-primaryDark">{product.description}</p>
      <p className="text-sm text-gray-700 mt-1">
        Industry: <span className="font-medium">{product.industry}</span>
      </p>

      {/* Star Rating */}
      <div className="flex items-center mt-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`text-yellow-400 ${
              i < product.stars ? "fill-current" : "text-gray-300"
            }`}
          >
            ★
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="mt-auto">
        <button
          className="mt-4 bg-primaryDark text-white py-2 border-2 border-transparent px-4 w-full rounded hover:bg-white hover:text-primaryDark hover:border-2 hover:border-primaryDark transition"
          onClick={onRequestQuote}
        >
          Request a Quote
        </button>

        {/* <Link href={product.url} className="relative inline-block">
          <button
            className="text-white bg-primaryBlue border border-primaryBlue rounded-full px-3 py-1 hover:bg-white hover:text-blue-600 absolute bottom-10 right-2 text-2xl transition-transform duration-300 hover:scale-110"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            ↗
          </button>
          {hovered && (
            <span className="absolute text-center w-24 bottom-20 -right-12 bg-blue-600 text-white text-xs px-2 py-1 rounded-md">
              Explore All
            </span>
          )}
        </Link> */}
      </div>
    </motion.div>
  );
};

const ProductSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null!);
  const productsRef = useRef<HTMLDivElement>(null!);

  // Scroll function
  const scrollContainer = (
    ref: React.RefObject<HTMLDivElement>,
    direction: "left" | "right"
  ) => {
    if (ref.current)
      ref.current.scrollBy({
        left: direction === "left" ? -150 : 150,
        behavior: "smooth",
      });
  };

  return (
    <motion.section
      className="container mx-auto px-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-center sectionHeading font-bold mt-10">
        FEATURED PRODUCTS
      </h2>

      {/* Tabs Section */}
      <div className="relative mt-6">
        <button
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-200 p-2 rounded-full shadow-md md:hidden"
          onClick={() => scrollContainer(tabsRef, "left")}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div
          ref={tabsRef}
          className="flex space-x-4 overflow-x-auto scrollbar-hide px-10 md:justify-center"
        >
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 text-xl  border border-primaryBlue hover:bg-secondaryBlue hover:text-primaryBlue rounded-full font-medium whitespace-nowrap transition ${
                activeCategory === category
                  ? "border-b-2 border-primaryBlue text-white bg-primaryBlue"
                  : "text-primaryBlue "
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <button
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-200 p-2 rounded-full shadow-md md:hidden"
          onClick={() => scrollContainer(tabsRef, "right")}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Products Grid */}
      <div className="relative mt-8">
        <button
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-200 p-2 rounded-full shadow-md md:hidden"
          onClick={() => scrollContainer(productsRef, "left")}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div
          ref={productsRef}
          className="flex space-x-4 overflow-x-auto scrollbar-hide px-10 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-6 py-10"
        >
          {products
            .filter((p) => p.category === activeCategory)
            .map((product, index) => (
              <ProductCard
                key={index}
                product={product}
                onRequestQuote={() => setSelectedProduct(product)}
              />
            ))}
        </div>

        <button
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-200 p-2 rounded-full shadow-md md:hidden"
          onClick={() => scrollContainer(productsRef, "right")}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative">
            <button
              className="absolute top-2 right-2 text-primaryDark hover:text-black"
              onClick={() => setSelectedProduct(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-lg font-bold">{selectedProduct.title}</h3>
            <form className="mt-4">
              <input
                type="text"
                className="w-full p-2 border rounded mb-3"
                placeholder="Your Name"
                required
              />
              <input
                type="email"
                className="w-full p-2 border rounded mb-3"
                placeholder="Your Email"
                required
              />
              <textarea
                className="w-full p-2 border rounded mb-3"
                placeholder="Your Message"
                rows={3}
                required
              />
              <button
                type="submit"
                className="bg-primaryDark text-white py-2 px-4 w-full rounded hover:bg-hoverRed transition"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </motion.section>
  );
};

export default ProductSection;
