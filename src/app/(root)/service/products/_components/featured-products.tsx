"use client";
import React, { useState, useEffect } from "react";

type DeliveryStatus = "In Stock" | "Urgent Delivery" | "Limited Stock";

interface Product {
  name: string;
  description: string;
  industry: string;
  deliveryStatus: DeliveryStatus[];
  imageUrl: string;
  brand?: string;
}

const badgeColors: Record<DeliveryStatus, string> = {
  "In Stock": "bg-green-100 text-green-700",
  "Urgent Delivery": "bg-red-100 text-red-700",
  "Limited Stock": "bg-yellow-100 text-yellow-700",
};
const inputStyle =
  "w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";
const products: Product[] = [
  {
    name: "Pressure Transmitter",
    description:
      "Series: EJA 430.\nRange: Customized.\nAccuracy: ±0.075% of URL.\nOutput: 4-20 mA.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "YOKOGAWA",
  },
  {
    name: "Pressure Gauges",
    description:
      "Dial Size: 2, 4, 6, 8, 10, 12 Inches.\nRange: Customized.\nAccuracy: ±0.075% of URL.\nOutput: 4-20 mA.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/gauges.png",
    brand: "WIKA",
  },
  {
    name: "Pressure Transmitter",
    description:
      "Series: EJA 430.\nRange: Customized.\nAccuracy: ±0.075% of URL.\nOutput: 4-20 mA.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "YOKOGAWA",
  },
  {
    name: "Pressure Transmitter",
    description:
      "Series: EJA 430.\nRange: Customized.\nAccuracy: ±0.075% of URL.\nOutput: 4-20 mA.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "YOKOGAWA",
  },
];

const FeaturedProduct = () => {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [tooltipPosition, setTooltipPosition] = useState<Record<number, string>>({});
  
    const handleRequestQuote = (product: Product) => {
      setSelectedProduct(product);
      setShowModal(true);
    };
  
    const closeModal = () => {
      setShowModal(false);
      setSelectedProduct(null);
    };
  
    const calculateTooltipPositions = () => {
      const elements = document.querySelectorAll<HTMLDivElement>(".product-card");
      const newTooltipPositions: Record<number, string> = {};
  
      elements.forEach((element, index) => {
        const rect = element.getBoundingClientRect();
        const isOverflowingRight = rect.right + 320 > window.innerWidth; // 320px is the tooltip width
        newTooltipPositions[index] = isOverflowingRight ? "left" : "right";
      });
  
      setTooltipPosition(newTooltipPositions);
    };
  
    useEffect(() => {
      calculateTooltipPositions(); // Calculate positions on mount
      window.addEventListener("resize", calculateTooltipPositions); // Recalculate on window resize
  
      return () => {
        window.removeEventListener("resize", calculateTooltipPositions); // Cleanup on unmount
      };
    }, []);
  
    useEffect(() => {
      if (showModal) {
        document.body.classList.add("overflow-hidden");
      } else {
        document.body.classList.remove("overflow-hidden");
      }
  
      return () => {
        document.body.classList.remove("overflow-hidden");
      };
    }, [showModal]);
  
    return (
      <section className="customWidth py-10 px-4 sm:px-6 lg:px-8">
        <h1 className="sectionHeading font-bold text-center mb-8">
          Featured Products
        </h1>
  
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <div key={index} className="relative group product-card">
              {/* Main Card */}
              <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-all duration-300 flex flex-col">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
  
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {product.name}
                </h2>
  
                <p className="text-gray-600 whitespace-pre-line mb-4 line-clamp-2">
                  {product.description}
                </p>
  
                {product.brand && (
                  <p className="text-gray-600 mb-2">Brand: {product.brand}</p>
                )}
  
                <div className="text-sm text-gray-500 mb-3">
                  <span className="font-medium text-gray-700">Industry:</span>{" "}
                  {product.industry}
                </div>
  
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.deliveryStatus.map((status, idx) => (
                    <span
                      key={idx}
                      className={`text-xs px-3 py-1 rounded-full font-medium ${badgeColors[status]}`}
                    >
                      {status}
                    </span>
                  ))}
                </div>
  
                <button
                  className="mt-auto px-5 py-2 bg-primaryBlue hover:bg-blue-600 text-white text-sm font-semibold rounded-md transition-all"
                  onClick={() => handleRequestQuote(product)}
                >
                  Request a Quote
                </button>
              </div>
  
              {/* Floating Tooltip Card on Hover */}
              <div
                className={`absolute top-0 ${
                  tooltipPosition[index] === "left" ? "right-full mr-4" : "left-full ml-4"
                } z-50 hidden group-hover:block w-80 max-w-sm`}
              >
                <div className="relative bg-white border border-gray-200 shadow-lg rounded-lg p-4">
                  {/* Tooltip Arrow */}
                  <div
                    className={`absolute ${
                      tooltipPosition[index] === "left"
                        ? "right-[-8px]"
                        : "left-[-8px]"
                    } top-4 w-4 h-4 bg-white rotate-45 border-l border-t border-gray-200`}
                  ></div>
  
                  <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                  <h3 className="text-base font-semibold mb-2">Specifications:</h3>
  
                  <p className="whitespace-pre-line text-sm text-gray-600 mb-2">
                    {product.description}
                  </p>
  
                  {product.brand && (
                    <p className="text-sm text-gray-500 mb-2">
                      <span className="font-medium text-gray-700">Brand:</span>{" "}
                      {product.brand}
                    </p>
                  )}
  
                  <p className="text-sm text-gray-500">
                    <span className="font-medium text-gray-700">Industry:</span>{" "}
                    {product.industry}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
  
        {/* Modal */}
        {showModal && selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-4">
            <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6 relative">
              <button
                className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
                onClick={closeModal}
              >
                &times;
              </button>
              <h2 className="text-2xl font-semibold mb-4">
                Request a Quote – {selectedProduct.name}
              </h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className={inputStyle}
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    required
                    className={inputStyle}
                  />
                </div>
  
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    className={inputStyle}
                  />
                  <input
                    type="text"
                    name="company"
                    placeholder="Company Name (optional)"
                    className={inputStyle}
                  />
                </div>
  
                <input
                  type="text"
                  name="product"
                  value={selectedProduct.name}
                  readOnly
                  className={`${inputStyle} bg-gray-100 cursor-not-allowed`}
                />
  
                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantity"
                  required
                  className={inputStyle}
                />
  
                <input
                  type="file"
                  name="attachment"
                  accept="image/*,application/pdf"
                  className={inputStyle}
                />
  
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Your Inquiry"
                  className={inputStyle}
                ></textarea>
  
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
                >
                  Submit Quote Request
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    );
  };
  
  export default FeaturedProduct;