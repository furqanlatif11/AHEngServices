"use client";

import React, { useEffect, useState } from "react";
import { Product } from "@/app/(root)/_components/products"; // Adjust path as needed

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
    "right"
  );

  useEffect(() => {
    const calculateTooltipPosition = () => {
      const element = document.getElementById(`product-card-${index}`);
      if (element) {
        const rect = element.getBoundingClientRect();
        const isOverflowingRight = rect.right + 320 > window.innerWidth; // Tooltip width approx
        setTooltipPosition(isOverflowingRight ? "left" : "right");
      }
    };

    calculateTooltipPosition();
    window.addEventListener("resize", calculateTooltipPosition);

    return () => {
      window.removeEventListener("resize", calculateTooltipPosition);
    };
  }, [index]);

  return (
    <div
      key={product.serial}
      id={`product-card-${index}`}
      className="relative group product-card"
    >
      {/* Main Card */}
      <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-all duration-300 flex flex-col">
        <img
          src={product.imageUrl}
          alt={product.name || "Product Image"}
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
        {product.internationalDevlivery && (
          <p className="text-gray-600 mb-2">
            International Delivery: {product.internationalDevlivery}
          </p>
        )}

        {product.warranty && (
          <p className="text-gray-600 mb-2">Warranty: {product.warranty}</p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {product.deliveryStatus.map((status, idx) => (
            <span
              key={idx}
              className={`text-xs px-3 py-1 rounded-full font-medium ${
                badgeColors[status as DeliveryStatus]
              }`}
            >
              {status}
            </span>
          ))}
        </div>

        <button
          className="mt-auto px-5 py-2 bg-primaryBlue hover:bg-blue-600 text-white text-sm font-semibold rounded-md transition-all"
          onClick={() => onRequestQuote(product)}
        >
          Request a Quote
        </button>
      </div>

      {/* Tooltip on Hover */}
      <div
        className={`absolute top-0 ${
          tooltipPosition === "left" ? "right-full mr-4" : "left-full ml-4"
        } z-50 hidden group-hover:block w-80 max-w-sm`}
      >
        <div className="relative bg-white border border-gray-200 shadow-lg rounded-lg p-4">
          {/* Arrow */}
          <div
            className={`absolute ${
              tooltipPosition === "left" ? "right-[-8px]" : "left-[-8px]"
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

          {product.industry && (
            <p className="text-sm text-gray-500">
              <span className="font-medium text-gray-700">Industry:</span>{" "}
              {product.industry}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
