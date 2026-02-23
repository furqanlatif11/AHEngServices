"use client";

import React, { useEffect, useState } from "react";
import { Product } from "@/app/(root)/_components/products";

type DeliveryStatus = "In Stock" | "Urgent Delivery" | "Limited Stock";

interface ProductCardProps {
  product: Product;
  index: number;
  badgeColors: Record<DeliveryStatus, string>;
  onRequestQuote: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  badgeColors,
  onRequestQuote,
}) => {
  const [tooltipPosition, setTooltipPosition] = useState<"left" | "right">(
    "right",
  );

    const handleWhatsApp = () => {
    const phoneNumber = "+923218468477"; // 🔁 Replace with your number (without +)

    const message = `
Hello,

I am interested in the following product:

Product Name: ${product.name}
Brand: ${product.brand ?? "N/A"}
Description: ${product.description}


Please share pricing, availability, and delivery timeline.

Thank you.
    `;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  useEffect(() => {
    const calculateTooltipPosition = () => {
      const element = document.getElementById(`product-card-${index}`);
      if (element) {
        const rect = element.getBoundingClientRect();
        const isOverflowingRight = rect.right + 340 > window.innerWidth;
        setTooltipPosition(isOverflowingRight ? "left" : "right");
      }
    };

    calculateTooltipPosition();
    window.addEventListener("resize", calculateTooltipPosition);

    return () => window.removeEventListener("resize", calculateTooltipPosition);
  }, [index]);

  return (
    <div id={`product-card-${index}`} className="relative group">
      {/* CARD */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        {/* IMAGE SECTION */}
        <div className="relative h-64 bg-gray-50 p-3 ">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="object-cover w-full h-full transition-transform rounded-md duration-700 group-hover:scale-105"
          />

          {/* BADGES */}
          {product.deliveryStatus && (
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              {product.deliveryStatus.map((status, i) => (
                <span
                  key={i}
                  className={`px-3 py-1 rounded-md text-xs font-semibold shadow-sm ${badgeColors[status as DeliveryStatus]}`}
                >
                  {status}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* CONTENT */}
        <div className="p-4">
          <h2 className="text-lg font-bold text-gray-900 mb-1">
            {product.name}
          </h2>

          <p className="text-sm text-gray-600 line-clamp-2 mb-4">
            {product.description}
          </p>

          {/* SPEC INFO */}
          <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-3">
            {product.brand && (
              <span className=" flex">
                <p className="text-gray-800">Brand:</p> {product.brand}
              </span>
            )}
            {product.industry && (
              <span className="border-l pl-3 flex">
                <p className="text-gray-800">Industry:</p> {product.industry}
              </span>
            )}
          </div>

          {/* CTA BUTTON */}
          <div className="flex gap-2">
            <button
              onClick={() => onRequestQuote(product)}
              className="w-full mt-4 py-2 bg-primaryBlue text-white text-sm font-semibold rounded-full hover:bg-blue-600 transition-all"
            >
              Request a Quote
            </button>
            <button
              onClick={handleWhatsApp}
              className="w-full mt-4 py-2 bg-white text-green-600 text-sm font-semibold rounded-full hover:bg-green-50 border border-green-600 transition-all"
            >
              Chat via WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* TOOLTIP */}
      <div
        className={`absolute top-0 ${
          tooltipPosition === "left" ? "right-full mr-4" : "left-full ml-4"
        } w-80 z-50 hidden group-hover:block`}
      >
        <div className="relative bg-white border border-gray-200 rounded-xl shadow-xl p-4 backdrop-blur-sm animate-fadeIn">
          {/* ARROW */}
          <div
            className={`absolute top-5 w-4 h-4 bg-white rotate-45 border-l border-t border-gray-200 ${
              tooltipPosition === "left" ? "right-[-8px]" : "left-[-8px]"
            }`}
          />

          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {product.name}
          </h3>

          <p className="text-sm text-gray-700 whitespace-pre-line mb-3">
            {product.description}
          </p>

          <div className="space-y-1 text-sm text-gray-600">
            {product.brand && (
              <p>
                <b className="text-gray-800">Brand:</b> {product.brand}
              </p>
            )}
            {product.industry && (
              <p>
                <b className="text-gray-800">Industry:</b> {product.industry}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* FADE-IN ANIMATION */}
      <style jsx>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.25s ease-out forwards;
          }
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(4px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

export default ProductCard;
