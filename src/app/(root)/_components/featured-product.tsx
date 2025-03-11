"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface Product {
  title: string;
  description: string;
  img: string;
  url: string;
}

const products: Product[] = [
  {
    title: "Auto Control Valves",
    description: "High-precision pressure gauge for industrial applications.",
    img: "/assets/images/Valves.png",
    url: "/products/valves",
  },
  {
    title: "Transmitters",
    description: "Advanced automation controller with real-time monitoring.",
    img: "/assets/images/Transmitters.png",
    url: "/products/valves",
  },
  {
    title: "Gauges",
    description: "Reliable and accurate temperature sensor for factories.",
    img: "/assets/images/Gauges.png",
    url: "/products/valves",
  },
  {
    title: "RTDs Sensors",
    description: "Precise flow meter for liquid and gas measurement.",
    img: "/assets/images/RTDs.png",
    url: "/products/valves",
  },
  {
    title: "Indicators",
    description: "Precise flow meter for liquid and gas measurement.",
    img: "/assets/images/Controllers.png",
    url: "/products/valves",
  },
  {
    title: "PLC",
    description: "Precise flow meter for liquid and gas measurement.",
    img: "/assets/images/PLC.webp",
    url: "/products/valves",
  },
  {
    title: "Positioners",
    description: "Precise flow meter for liquid and gas measurement.",
    img: "/assets/images/Positioers.webp",
    url: "/products/valves",
  },
  {
    title: "Paperless Recorders",
    description: "Precise flow meter for liquid and gas measurement.",
    img: "/assets/images/Recorders.webp",
    url: "/products/valves",
  },
];

const ProductCard: React.FC<{
  product: Product;
  onRequestQuote: () => void;
}> = ({ product, onRequestQuote }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="border rounded-lg p-2 shadow-lg bg-white relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <img
        src={product.img}
        alt={product.title}
        className="w-full rounded-md object-cover mb-6"
      />
      <h3 className="cardTitle22 font-semibold">{product.title}</h3>
      <p className="text-sm text-gray-600">{product.description}</p>
      <button
        className="mt-4 bg-primaryRed text-white py-2 px-4 w-full rounded hover:bg-hoverRed transition"
        onClick={onRequestQuote}
      >
        Request a Quote
      </button>
      <Link href={product.url} className="relative inline-block">
        <button
          className="text-white bg-blue-600 border border-blue-600 rounded-full px-3 py-1 hover:bg-white hover:text-blue-600 absolute bottom-28 right-2 text-2xl transition-transform duration-300 hover:scale-110"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          ↗
        </button>
        {hovered && (
          <span className="absolute text-center w-24 bottom-40 -right-12 -translate-x-1/2 bg-blue-600 text-white text-xs px-2 py-1 rounded-md opacity-100 transition-opacity duration-300">
            Explore All
          </span>
        )}
      </Link>
    </motion.div>
  );
};

const ProductSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  // Function to toggle modal and lock background scrolling
  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "auto";
  }, [isModalOpen]);

  const handleRequestQuote = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <motion.section
      ref={ref}
      className="container customWidth px-6 lg:px-0 mx-auto"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="sectionHeading text-center mt-10">Featured Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 py-20">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            product={product}
            onRequestQuote={() => handleRequestQuote(product)}
          />
        ))}
      </div>

      {/* Quote Modal */}
      {isModalOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[10001]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white p-6 rounded-lg shadow-lg w-96 relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-semibold mb-4 text-center">
              Request a Quote
            </h3>
            <p>Enter Your Details Below:</p>

            <form>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border p-2 rounded mb-3"
              />
              <input
                type="text"
                placeholder="Contact Number"
                className="w-full border p-2 rounded mb-3"
              />
              <input
                type="email"
                placeholder="E-mail Address"
                className="w-full border p-2 rounded mb-3"
              />
              <select className="w-full border p-2 rounded mb-3">
                <option value="individual">Individual</option>
                <option value="company">Company</option>
              </select>
              <p className="text-gray-700 mb-4">
                Category: {selectedProduct?.title}
              </p>
              <textarea
                placeholder="Describe your product requirements"
                className="w-full border p-2 rounded mb-3"
                rows={4}
              ></textarea>
              <button
                type="submit"
                className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition"
              >
                Submit Quote Request
              </button>
            </form>
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 text-white bg-red-600 rounded-md px-2 py-1"
            >
              ✖
            </button>
          </motion.div>
        </motion.div>
      )}
    </motion.section>
  );
};

export default ProductSection;
