"use client";
import React, { useState, useEffect, useMemo } from "react";
import { products, type Product } from "@/app/(root)/_components/products";
import ProductCard from "../../_components/product-card";
import { ChevronDown } from "lucide-react";
import QuoteRequestModal from "../../_components/product-modal";
import CustomQuoteCard from "@/app/(root)/_components/CustomQuoteCard";
import CustomQuoteForm from "@/app/(root)/_components/CustomQuoteForm";

type DeliveryStatus = "In Stock" | "Urgent Delivery" | "Limited Stock";

const positionerSerials = ["RDPR-54", "RTD-TR-55", "RTDPTW-56"];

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
  const [showCustomForm, setShowCustomForm] = useState(false);
  const positioners = useMemo(
    () => getProductsBySerials(positionerSerials),
    []
  );

  const [featuredLimit, setFeaturedLimit] = useState(6);

  const handleRequestQuote = (product: Product | null = null) => {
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

  const displayedPositioners = positioners.slice(0, featuredLimit);
  const showMore = featuredLimit < positioners.length;

  return (
    <section className="customWidth py-10 px-4 sm:px-6 lg:px-8">
      {/* Featured Section */}
      <h2 className="sectionHeading font-bold text-center mb-8 mt-20">
        RTDs & THERMOCOUPLES
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayedPositioners.map((product, index) => (
          <ProductCard
            key={product.serial}
            product={product}
            index={index}
            badgeColors={badgeColors}
            onRequestQuote={handleRequestQuote}
          />
        ))}

        {/* Add "Custom Quote" card at the end */}
        {!showMore && (
          <CustomQuoteCard onClick={() => setShowCustomForm(true)} />
        )}
      </div>

      {showMore && (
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
      {showModal && selectedProduct &&(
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
