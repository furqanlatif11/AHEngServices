"use client";
import React, { useState, useEffect, useMemo } from "react";
import { products, type Product } from "@/app/(root)/_components/products";
import ProductCard from "../../_components/product-card";
import { ChevronDown } from "lucide-react";
import QuoteRequestModal from "../../_components/product-modal";
import CustomQuoteCard from "@/app/(root)/_components/CustomQuoteCard";
import CustomQuoteForm from "@/app/(root)/_components/CustomQuoteForm";

type DeliveryStatus = "In Stock" | "Urgent Delivery" | "Limited Stock";

const valvesSerials = [
  "SSBVK-25",
  "BVY-26",
  "BVY-27",
  "BVY-27",
  "CVY-28",
  "ACVM-29",
  "LUVYT-30",
  "BVKS-31",
  "RGCVFS-32",
  "SCSVS-33",
  "SDVDH CL-34",
  "SVA-35",
  "ABVA-36",
  "PV-37",
  "PVP-38",
  "BV-39",
  "BVT-40",
];

const getProductsBySerials = (serials: string[]): Product[] =>
  products.filter((product) => serials.includes(product.serial));

const badgeColors: Record<DeliveryStatus, string> = {
  "In Stock": "bg-green-100 text-green-700",
  "Urgent Delivery": "bg-red-100 text-red-700",
  "Limited Stock": "bg-yellow-100 text-yellow-700",
};

const ProductsList = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [valvesLimit, setValvesLimit] = useState(6);
  const [showCustomForm, setShowCustomForm] = useState(false);

  const valves = useMemo(() => getProductsBySerials(valvesSerials), []);

  const handleRequestQuote = (product: Product | null) => {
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
    <section className="customWidth py-10 px-4 sm:px-6 lg:px-8">
      <h2 className="sectionHeading font-bold text-center mb-8 mt-20">
        Wide Range of Valves
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {valves.slice(0, valvesLimit).map((product, index) => (
          <ProductCard
            key={product.serial}
            product={product}
            index={index}
            badgeColors={badgeColors}
            onRequestQuote={handleRequestQuote}
          />
        ))}

        {/* Custom Quote Card */}
        <CustomQuoteCard onClick={() => setShowCustomForm(true)} />
      </div>

      {valvesLimit < valves.length && (
        <div className="text-center mt-4">
          <button
            onClick={() => setValvesLimit((prev) => prev + 6)}
            className="px-6 py-2 bg-primaryBlue text-white rounded-full hover:bg-blue-700 disabled:bg-gray-400"
          >
            <span className="flex items-center gap-2">
              View More <ChevronDown size={20} />
            </span>
          </button>
        </div>
      )}

      {/* Quote Modal for both product and custom quote */}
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
