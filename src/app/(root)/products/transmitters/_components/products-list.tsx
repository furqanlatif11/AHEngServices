"use client";
import React, { useState, useEffect, useMemo } from "react";
import { products, type Product } from "@/app/(root)/_components/products";
import { ChevronDown } from "lucide-react";
import QuoteRequestModal from "../../_components/product-modal";
import ProductCard from "../../_components/product-card";
import CustomQuoteForm from "@/app/(root)/_components/CustomQuoteForm";
import CustomQuoteCard from "@/app/(root)/_components/CustomQuoteCard";
type DeliveryStatus = "In Stock" | "Urgent Delivery" | "Limited Stock";

//Products with these serials are featured in the UI
// You can add more serials to these arrays to feature more products
const pressureTransmitterSerials = ["PTY-03", "PTY-01", "PTY-02", "DPTY-04"];
const levelTransmitterSerials = ["DPLTY-05"];
const temperatureTransmittersSerials = ["TTY-06", "TTY-07", "TTR-08"];

// Function to get products by serial numbers
const getProductsBySerials = (serials: string[]): Product[] =>
  products.filter((product) => serials.includes(product.serial));

// Badge colors for different delivery statuses
const badgeColors: Record<DeliveryStatus, string> = {
  "In Stock": "bg-green-100 text-green-700",
  "Urgent Delivery": "bg-red-100 text-red-700",
  "Limited Stock": "bg-yellow-100 text-yellow-700",
};

const ProductsList = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showCustomForm, setShowCustomForm] = useState(false);

  const pressureTransmitters = useMemo(
    () => getProductsBySerials(pressureTransmitterSerials),
    []
  );
  const levelTransmitters = useMemo(
    () => getProductsBySerials(levelTransmitterSerials),
    []
  );
  const temperatureTransmitters = useMemo(
    () => getProductsBySerials(temperatureTransmittersSerials),
    []
  );

  // Limit states
  const [featuredLimit, setFeaturedLimit] = useState(6);

  const handleRequestQuote = (product: Product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", showModal);
    return () => document.body.classList.remove("overflow-hidden");
  }, [showModal]);

  return (
    <section className="customWidth py-10 px-4 sm:px-6 lg:px-8 ">
      {/* Featured Section */}
      <h2 className="sectionHeading font-bold text-center mb-8 mt-20">
        Pressure Transmitters
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pressureTransmitters.slice(0, featuredLimit).map((product, index) => (
          <ProductCard
            key={product.serial}
            product={product}
            index={index}
            badgeColors={badgeColors}
            onRequestQuote={handleRequestQuote}
          />
        ))}
        <CustomQuoteCard onClick={() => setShowCustomForm(true)} />
      </div>
      {featuredLimit < pressureTransmitters.length && (
        <div className="text-center mt-4">
          <button
            onClick={() => setFeaturedLimit((prev) => prev + 6)}
            className="px-6 py-2 bg-primaryBlue text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            <span className="flex items-center gap-2">
              Show More <ChevronDown size={20} />
            </span>
          </button>
        </div>
      )}

      {/* LEvel Transmitter Section */}
      <h2 className="sectionHeading font-bold text-center mb-8 mt-20">
        Level Transmitters
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {levelTransmitters.slice(0, featuredLimit).map((product, index) => (
          <ProductCard
            key={product.serial}
            product={product}
            index={index}
            badgeColors={badgeColors}
            onRequestQuote={handleRequestQuote}
          />
        ))}
        <CustomQuoteCard onClick={() => setShowCustomForm(true)} />
      </div>
      {featuredLimit < levelTransmitters.length && (
        <div className="text-center mt-4">
          <button
            onClick={() => setFeaturedLimit((prev) => prev + 6)}
            className="px-6 py-2 bg-primaryBlue text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            <span className="flex items-center gap-2">
              Show More <ChevronDown size={20} />
            </span>
          </button>
        </div>
      )}

      {/* Temperature Transmitter Section */}
      <h2 className="sectionHeading font-bold text-center mb-8 mt-20">
        Temperature Transmitters
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {temperatureTransmitters
          .slice(0, featuredLimit)
          .map((product, index) => (
            <ProductCard
              key={product.serial}
              product={product}
              index={index}
              badgeColors={badgeColors}
              onRequestQuote={handleRequestQuote}
            />
          ))}
        <CustomQuoteCard onClick={() => setShowCustomForm(true)} />
      </div>
      {featuredLimit < temperatureTransmittersSerials.length && (
        <div className="text-center mt-4">
          <button
            onClick={() => setFeaturedLimit((prev) => prev + 6)}
            className="px-6 py-2 bg-primaryBlue text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            <span className="flex items-center gap-2">
              Show More <ChevronDown size={20} />
            </span>
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && selectedProduct && (
        <QuoteRequestModal
          showModal={showModal}
          selectedProduct={selectedProduct}
          closeModal={closeModal}
        />
      )}
      {showCustomForm && (
        <CustomQuoteForm onClose={() => setShowCustomForm(false)} />
      )}
    </section>
  );
};

export default ProductsList;
