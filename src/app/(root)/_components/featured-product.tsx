import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, X } from "lucide-react";

import { products as allProducts, Product as ProductType } from "./products";

// Local UI product type includes extra optional arrays used in the modal
type UIProduct = ProductType & {
  specifications?: string[];
  features?: string[];
  applications?: string[];
  img?: string;
};

// Return products matching serials (in the same order). If a product isn't found, return a minimal fallback entry.
const getProductsBySerials = (serials: string[]): UIProduct[] => {
  return serials
    .map((serial) => {
      const found = allProducts.find(
        (p) =>
          p.serial === serial ||
          p.serial?.toUpperCase() === serial.toUpperCase(),
      );
      if (!found) {
        return {
          serial,
          name: serial,
          description: "Details coming soon.",
          imageUrl: "/assets/images/Transmitters.png",
        } as UIProduct;
      }

      // Normalize image fields (some products use `imageUrl`, others `img`)
      const imageUrl =
        found.imageUrl ||
        (found as UIProduct).img ||
        "/assets/images/Transmitters.png";
      return {
        ...found,
        imageUrl,
      } as UIProduct;
    })
    .filter(Boolean);
};

const categorySerials = [
  {
    name: "Transmitters",
    serials: [
      "PTY-03",
      "PTY-01",
      "PTY-02",
      "DPTY-04",
      "DPLTY-05",
      "TTY-06",
      "TTY-07",
      "TTR-08",
    ],
  },
  { name: "Gauges", serials: ["PGW-14", "TGW-15", "SSCGW-19", "VPGW-20"] },
  {
    name: "Valves",
    serials: ["SSBVK-25", "BVY-26", "BVY-27", "CVY-28", "ACVM-29"],
  },
  { name: "Controllers", serials: ["PCY-43", "PCY-44", "UMIW-71", "IBWCS-47"] },
  { name: "Flow Meters", serials: ["VFMF-57", "EMFMS-63"] },
  { name: "Positioners", serials: ["EPPY-59", "EPPY-60"] },
];

const FeaturedProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState(categorySerials[0].name);
  const [selectedProduct, setSelectedProduct] = useState<UIProduct | null>(
    null,
  );
  const [showModal, setShowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [successModal, setSuccessModal] = useState(false);
  const [errorModal, setErrorModal] = useState(false);
  const currentSerials =
    categorySerials.find((c) => c.name === activeCategory)?.serials || [];
  const filteredProducts = useMemo(
    () => getProductsBySerials(currentSerials),
    [activeCategory],
  );

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 px-4 md:px-8 lg:px-12 e">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Featured Products
          </motion.h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our premium industrial solutions engineered for excellence
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mb-8 border-b border-gray-200">
          <div className="flex flex-wrap gap-1 justify-center">
            {categorySerials.map(({ name }) => {
              const active = name === activeCategory;
              return (
                <button
                  key={name}
                  onClick={() => setActiveCategory(name)}
                  className={`relative px-6 py-3 text-base  transition-all duration-300 ${
                    active
                      ? "text-blue-600 font-semibold"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {name}
                  {active && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex justify-end gap-2 mb-6">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full border border-gray-300 hover:border-blue-600 hover:bg-blue-50 transition-all group"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full border border-gray-300 hover:border-blue-600 hover:bg-blue-50 transition-all group"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
          </button>
        </div>

        {/* Products Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.serial}
                  product={product}
                  onViewDetails={() => {
                    setSelectedProduct(product);
                    setShowDetailsModal(true);
                  }}
                  onRequestQuote={() => {
                    setSelectedProduct(product);
                    setShowModal(true);
                  }}
                  delay={idx * 0.1}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Product Details Modal */}
      {showDetailsModal && selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedProduct(null);
          }}
          onRequestQuote={() => {
            setShowDetailsModal(false);
            setShowModal(true);
          }}
        />
      )}

      {/* Quote Request Modal */}
      {showModal && selectedProduct && (
        <QuoteModal
          product={selectedProduct}
          onClose={() => {
            setShowModal(false);
            setSelectedProduct(null);
          }}
          onSuccess={() => {
            setSuccessModal(true);
            setShowModal(false);
          }}
          onError={() => {
            setErrorModal(true);
            setShowModal(false);
          }}
        />
      )}

      {/* Success Modal */}
      {successModal && (
        <SuccessModal
          onClose={() => {
            setSuccessModal(false);
            setSelectedProduct(null);
          }}
        />
      )}

      {/* Error Modal */}
      {errorModal && (
        <ErrorModal
          onClose={() => {
            setErrorModal(false);
            setSelectedProduct(null);
          }}
        />
      )}

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

const ProductCard: React.FC<{
  product: UIProduct;
  onViewDetails: () => void;
  onRequestQuote: () => void;
  delay: number;
}> = ({ product, onViewDetails, onRequestQuote, delay }) => {
  const [isHovered, setIsHovered] = useState(false);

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
      message,
    )}`;

    window.open(url, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="min-w-[320px] max-w-[320px] snap-start"
    >
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
        {/* Image Container */}
        <div className="relative h-64 bg-gray-100 overflow-hidden group">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Overlay on Hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3"
          >
            <button
              onClick={onViewDetails}
              className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
              aria-label="View details"
            >
              <Eye className="w-5 h-5 text-gray-900" />
            </button>
          </motion.div>

          {/* Serial Badge */}
          {/* <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {product.serial}
          </div> */}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Tags */}
          <div className="flex gap-2 mb-3">
            {product.brand && (
              <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-md font-medium">
                {product.brand}
              </span>
            )}
            {product.industry && (
              <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                {product.industry}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-4 flex-1 overflow-hidden line-clamp-3">
            {product.description}
          </p>

          {/* CTA */}
          <div className="pt-4 border-t border-gray-100">
            <button
              onClick={onRequestQuote}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors text-sm"
            >
              Request Quote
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
    </motion.div>
  );
};

const ProductDetailsModal: React.FC<{
  product: UIProduct;
  onClose: () => void;
  onRequestQuote: () => void;
}> = ({ product, onClose, onRequestQuote }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-blue-600 font-semibold mb-1">
                {product.serial}
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                {product.name}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Image */}
          <div className="mb-6">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-80 object-cover  rounded-xl"
            />
          </div>

          {/* Tags */}
          <div className="flex gap-2 mb-6">
            {product.brand && (
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                {product.brand}
              </span>
            )}
            {product.industry && (
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                {product.industry}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-3">
              Description
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Specifications */}
          {product.specifications && product.specifications.length > 0 && (
            <div className="mb-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">
                Specifications
              </h4>
              <ul className="space-y-2">
                {product.specifications.map((spec, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-gray-600"
                  >
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Features */}
          {product.features && product.features.length > 0 && (
            <div className="mb-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">Features</h4>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-gray-600"
                  >
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Applications */}
          {product.applications && product.applications.length > 0 && (
            <div className="mb-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">
                Applications
              </h4>
              <ul className="space-y-2">
                {product.applications.map((app, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-gray-600"
                  >
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          <div className="pt-6 border-t border-gray-200">
            <button
              onClick={onRequestQuote}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Request Quote for This Product
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const QuoteModal: React.FC<{
  product: UIProduct;
  onClose: () => void;
  onSuccess: () => void;
  onError: () => void;
}> = ({ product, onClose, onSuccess, onError }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    quantity: "1",
    message: "",
    productName: product.name || "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    // Handle form submission logic here
    e.preventDefault();
    setIsLoading(true);

    //creating object to send via api
    const payload = new FormData();
    payload.append("formType", "quote");
    payload.append("productSerial", product.serial || "");
    payload.append("productName", product.name || "");
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("company", formData.company);
    payload.append("phone", formData.phone);
    payload.append("quantity", formData.quantity);
    payload.append("message", formData.message);

    try {
      const response = await fetch("api/quote", {
        method: "POST",
        body: payload,
      });
      if (response.ok) {
        onSuccess();
      } else {
        onError();
      }
    } catch {
      onError();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b bg-blue-600 border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white">Request Quote</h3>
              <p className="text-white mt-1">
                Fill in your details to get a customized quote
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 transition-colors"
              aria-label="Close modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6 bg-gray-50 border-b border-gray-200">
          <div className="flex gap-4">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-24 h-24 object-cover rounded-lg"
            />
            <div className="flex-1">
              <div className="text-xs text-blue-600 font-semibold mb-1">
                {product.serial}
              </div>
              <h4 className="font-bold text-gray-900 mb-1">{product.name}</h4>
              <p className="text-sm text-gray-600 line-clamp-2">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Your Nmae"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="name@company.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Company Inc."
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product Name
              </label>
              <input
                type="text"
                value={formData.productName}
                onChange={(e) =>
                  setFormData({ ...formData, productName: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) =>
                  setFormData({ ...formData, quantity: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Additional Details
            </label>
            <textarea
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              placeholder="Any specific requirements or questions..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg
                    className="w-5 h-5 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Submitting...
                </>
              ) : (
                "Submit Request"
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const SuccessModal: React.FC<{
  onClose: () => void;
}> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full text-center p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Icon */}
        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Message */}
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Success!</h3>
        <p className="text-gray-600 mb-6">
          Your quote request has been submitted successfully. We&apos;ll get
          back to you soon!
        </p>

        {/* CTA */}
        <button
          onClick={onClose}
          className="w-full px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  );
};

const ErrorModal: React.FC<{
  onClose: () => void;
}> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full text-center p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Error Icon */}
        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        </div>

        {/* Message */}
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Error</h3>
        <p className="text-gray-600 mb-6">
          Failed to submit your quote request. Please try again later.
        </p>

        {/* CTA */}
        <button
          onClick={onClose}
          className="w-full px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  );
};

export default FeaturedProductsSection;
