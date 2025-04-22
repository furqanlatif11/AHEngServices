"use client";
import React, { useState, useEffect, useMemo } from "react";
import { products, type Product } from "@/app/(root)/_components/products";
import { getProductBySerial } from "@/app/(root)/_components/products";
import ProductCard from "@/app/(root)/service/products/_components/product-card";
import QuoteRequestModal from "./product-modal";
import { ChevronDown, Plus } from "lucide-react";
type DeliveryStatus = "In Stock" | "Urgent Delivery" | "Limited Stock";

//Products with these serials are featured in the UI
// You can add more serials to these arrays to feature more products
const featuredSerials = ["BVY-26", "PTY-01", "TGW-17"];
const mostRunningSerials = ["BVY-26", "SVC-21", "PTY-01", "TGW-17"];
const urgentDeliverySerials = products
  .filter((p) => p.deliveryStatus.includes("Urgent Delivery"))
  .map((p) => p.serial);

// Function to get products by serial numbers
const getProductsBySerials = (serials: string[]): Product[] =>
  products.filter((product) => serials.includes(product.serial));

// Badge colors for different delivery statuses
const badgeColors: Record<DeliveryStatus, string> = {
  "In Stock": "bg-green-100 text-green-700",
  "Urgent Delivery": "bg-red-100 text-red-700",
  "Limited Stock": "bg-yellow-100 text-yellow-700",
};

// Styles for the input fields in the modal
const inputStyle =
  "w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

  const FeaturedProduct = () => {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [showModal, setShowModal] = useState(false);
  
    const featuredProducts = useMemo(() => getProductsBySerials(featuredSerials), []);
    const mostRunningProducts = useMemo(() => getProductsBySerials(mostRunningSerials), []);
    const urgentProducts = useMemo(() => getProductsBySerials(urgentDeliverySerials), []);
  
    // Limit states
    const [featuredLimit, setFeaturedLimit] = useState(6);
    const [runningLimit, setRunningLimit] = useState(6);
    const [urgentLimit, setUrgentLimit] = useState(6);
  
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
        <h2 className="sectionHeading font-bold text-center mb-8 mt-20">Featured Products</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.slice(0, featuredLimit).map((product, index) => (
            <ProductCard
              key={product.serial}
              product={product}
              index={index}
              badgeColors={badgeColors}
              onRequestQuote={handleRequestQuote}
            />
          ))}
        </div>
        {featuredLimit < featuredProducts.length && (
          <div className="text-center mt-4">
            <button
              onClick={() => setFeaturedLimit((prev) => prev + 6)}
              className="px-6 py-2 bg-primaryBlue text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
              <span className="flex items-center gap-2">Show More <ChevronDown size={20}/></span>
            </button>
          </div>
        )}
  
        {/* Most Running Section */}
        <h2 className="sectionHeading font-bold text-center mb-8 mt-20">High In Demand</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mostRunningProducts.slice(0, runningLimit).map((product, index) => (
            <ProductCard
              key={product.serial}
              product={product}
              index={index}
              badgeColors={badgeColors}
              onRequestQuote={handleRequestQuote}
            />
          ))}
        </div>
        {runningLimit < mostRunningProducts.length && (
          <div className="text-center mt-4">
            <button
              onClick={() => setRunningLimit((prev) => prev + 6)}
              className="px-6 py-2 bg-primaryBlue text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
             <span className="flex items-center gap-2">Show More <ChevronDown size={20}/></span>
            </button>
          </div>
        )}
  
        {/* Urgent Delivery Section */}
        <h2 className="sectionHeading font-bold text-center mb-8 mt-20">Keeping Stock For Quick Delivery</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {urgentProducts.slice(0, urgentLimit).map((product, index) => (
            <ProductCard
              key={product.serial}
              product={product}
              index={index}
              badgeColors={badgeColors}
              onRequestQuote={handleRequestQuote}
            />
          ))}
        </div>
        {urgentLimit < urgentProducts.length && (
          <div className="text-center mt-4">
            <button
              onClick={() => setUrgentLimit((prev) => prev + 6)}
              className="px-6 py-2 bg-primaryBlue text-white rounded-full hover:bg-blue-700 disabled:bg-gray-400 "
            >
              <span className="flex items-center gap-2">Show More <ChevronDown size={20}/></span>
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
      </section>
    );
  };
  
export default FeaturedProduct;
