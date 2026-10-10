"use client";

import Image from "next/image";
import React from "react";
import type { Product } from "@/app/(root)/_components/products";
import { ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";

type DeliveryStatus = "In Stock" | "Urgent Delivery" | "Limited Stock";

interface ProductCardProps {
  product: Product;
  index: number;
  badgeColors: Record<DeliveryStatus, string>;
  onRequestQuote: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  badgeColors,
  onRequestQuote,
}) => {
  const handleWhatsApp = () => {
    const message = `Hello, I am interested in ${product.name} (${product.serial}). Please share pricing, availability, and delivery information.`;
    window.open(
      `https://wa.me/923218468477?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const highlights = (product.description ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 2);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50 p-5">
        <Image
          src={product.imageUrl || product.img || "/assets/images/Transmitters.png"}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 rounded-md border border-slate-200 bg-white/95 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 shadow-sm">
          {product.serial}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex min-h-7 flex-wrap gap-2">
          {product.deliveryStatus?.map((status) => (
            <span
              key={status}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                badgeColors[status as DeliveryStatus] ??
                "bg-slate-100 text-slate-700"
              }`}
            >
              {status}
            </span>
          ))}
        </div>

        <h2 className="text-lg font-semibold leading-snug text-slate-900">
          {product.name.trim()}
        </h2>
        {product.brand && (
          <p className="mt-1 text-sm text-slate-500">{product.brand}</p>
        )}

        {highlights.length > 0 && (
          <ul className="mt-4 flex-1 space-y-2 border-t border-slate-100 pt-4">
            {highlights.map((line) => {
              const [label, ...valueParts] = line.split(":");
              const value = valueParts.join(":").trim();
              return (
                <li
                  key={line}
                  className="flex gap-2 text-sm leading-5 text-slate-600"
                >
                  <ShieldCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-sky-700"
                    aria-hidden="true"
                  />
                  <span className="line-clamp-2">
                    {value ? (
                      <>
                        <span className="font-medium text-slate-700">
                          {label}:
                        </span>{" "}
                        {value}
                      </>
                    ) : (
                      line
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onRequestQuote(product)}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-[#0b4b78] px-3 text-sm font-semibold text-white transition hover:bg-[#083b60] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            Request quote
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleWhatsApp}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <MessageCircle size={15} aria-hidden="true" />
            WhatsApp
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
