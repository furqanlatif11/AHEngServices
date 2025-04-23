"use client";
import React, { useState, useEffect, useMemo } from "react";
import { products, type Product } from "@/app/(root)/_components/products";
import ProductCard from "@/app/(root)/service/products/_components/product-card";
import { ChevronDown } from "lucide-react";
import QuoteRequestModal from "../../_components/product-modal";
type DeliveryStatus = "In Stock" | "Urgent Delivery" | "Limited Stock";

//Products with these serials are featured in the UI
// You can add more serials to these arrays to feature more products
const pressureGaugeSerials = ["PGW-14", "TGW-15", "TGW-16", "TGW-17", "SSCGW-19", "SSCGW-19", "VPGW-20"];
const levelTransmitterSerials = ["DPLTY-05"];
const temperatureTransmittersSerials = ["TTY-06", "TTY-07", "TTR-08"];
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

  const ProductsList = () => {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [showModal, setShowModal] = useState(false);
  
    const pressureGauges = useMemo(() => getProductsBySerials(pressureGaugeSerials), []);
    const levelTransmitters = useMemo(() => getProductsBySerials(levelTransmitterSerials), []);
    const temperatureTransmitters = useMemo(() => getProductsBySerials(temperatureTransmittersSerials), []);
  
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
        <h2 className="sectionHeading font-bold text-center mb-8 mt-20">Most Used Gauges</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pressureGauges.slice(0, featuredLimit).map((product, index) => (
            <ProductCard
              key={product.serial}
              product={product}
              index={index}
              badgeColors={badgeColors}
              onRequestQuote={handleRequestQuote}
            />
          ))}
        </div>
        
  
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
  
export default ProductsList;
