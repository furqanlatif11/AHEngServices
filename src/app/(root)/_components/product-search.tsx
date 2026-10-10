"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import type { Product } from "./products";

const PRODUCT_CATEGORY_ROUTES = [
  {
    slug: "/products/pressure-switches",
    keywords: ["pressure switch"],
  },
  {
    slug: "/products/level-sensors",
    keywords: ["level sensor", "level switch"],
  },
  {
    slug: "/products/temperature-sensors",
    keywords: ["temperature sensor"],
  },
  {
    slug: "/products/control-valves",
    keywords: ["control valve"],
  },
  {
    slug: "/products/signal-converters",
    keywords: ["signal converter"],
  },
  {
    slug: "/products/controllers",
    keywords: ["controller"],
  },
  {
    slug: "/products/transmitters",
    keywords: ["transmitter", "level transmitter", "pressure transmitter", "temperature transmitter"],
  },
  {
    slug: "/products/gauges",
    keywords: ["gauge"],
  },
  {
    slug: "/products/valves",
    keywords: ["valve"],
  },
  {
    slug: "/products/positioners",
    keywords: ["positioner"],
  },
  {
    slug: "/products/rtds-&-thermocouples",
    keywords: ["temperature sensor"],
  },
  {
    slug: "/products/rtds",
    keywords: ["rtd"],
  },
  {
    slug: "/products/thermocouples",
    keywords: ["thermocouple"],
  },
  {
    slug: "/products/flow-meters",
    keywords: ["flow meter", "flowmeter"],
  },
  {
    slug: "/products/indicators-&-controllers",
    keywords: ["controller", "pid", "display"],
  },
  {
    slug: "/products/indicators",
    keywords: ["indicator"],
  },
] as const;

function getProductText(product: Product) {
  return [
    product.name,
    product.serial,
    product.brand,
    product.category,
    product.description,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function getProductRoute(product: Product) {
  const text = getProductText(product);
  return (
    PRODUCT_CATEGORY_ROUTES.find(({ keywords }) =>
      keywords.some((keyword) => text.includes(keyword)),
    )?.slug ?? "/products"
  );
}

export default function ProductSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [catalog, setCatalog] = useState<Product[] | null>(null);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(false);
  const [catalogError, setCatalogError] = useState(false);
  const catalogRequest = useRef<Promise<Product[]> | null>(null);

  const matches = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery || !catalog) return [];

    return catalog
      .filter((product) => getProductText(product).includes(normalizedQuery))
      .slice(0, 5);
  }, [catalog, query]);

  const loadCatalog = () => {
    if (catalog || catalogRequest.current) return;

    setIsLoadingCatalog(true);
    setCatalogError(false);
    const request = import("./products").then(({ products }) => products);
    catalogRequest.current = request;

    void request
      .then(setCatalog)
      .catch((error: unknown) => {
        console.error("Unable to load the product catalog for search.", error);
        catalogRequest.current = null;
        setCatalogError(true);
      })
      .finally(() => setIsLoadingCatalog(false));
  };

  const selectProduct = (product: Product) => {
    setQuery(product.name);
    setIsFocused(false);
    router.push(getProductRoute(product));
  };

  return (
    <div className="relative">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (matches[activeIndex]) selectProduct(matches[activeIndex]);
          else router.push("/products");
        }}
        className={`flex min-h-14 items-center gap-3 rounded-lg border bg-white px-4 shadow-sm transition-colors ${
          isFocused
            ? "border-primaryBlue ring-2 ring-primaryBlue/15"
            : "border-slate-300 hover:border-slate-400"
        }`}
      >
        <Search
          className="h-[18px] w-[18px] shrink-0 text-slate-400"
          aria-hidden
        />
        <label className="sr-only" htmlFor="hero-product-search">
          Search products
        </label>
        <input
          id="hero-product-search"
          role="combobox"
          type="search"
          autoComplete="off"
          value={query}
          onChange={(event) => {
            const nextQuery = event.target.value;
            setQuery(nextQuery);
            setActiveIndex(0);
            if (nextQuery.trim()) loadCatalog();
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" && matches.length) {
              event.preventDefault();
              setActiveIndex((index) => (index + 1) % matches.length);
            }
            if (event.key === "ArrowUp" && matches.length) {
              event.preventDefault();
              setActiveIndex((index) => (index - 1 + matches.length) % matches.length);
            }
            if (event.key === "Escape") setIsFocused(false);
          }}
          placeholder="Try “pressure transmitter”"
          aria-autocomplete="list"
          aria-controls="hero-product-results"
          aria-expanded={isFocused && matches.length > 0}
          aria-activedescendant={
            isFocused && matches.length
              ? `hero-product-result-${activeIndex}`
              : undefined
          }
          className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          aria-label="Search products"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primaryBlue text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
        >
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </form>

      {isFocused && matches.length > 0 && (
        <ul
          id="hero-product-results"
          role="listbox"
          aria-label="Matching products"
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl shadow-slate-900/10"
        >
          {matches.map((product, index) => (
            <li
              key={`${product.serial}-${product.name}`}
              id={`hero-product-result-${index}`}
              role="option"
              aria-selected={index === activeIndex}
            >
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectProduct(product)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                  index === activeIndex ? "bg-blue-50" : "hover:bg-slate-50"
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-50 font-mono text-[10px] font-semibold text-primaryBlue">
                  {product.serial}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-slate-800">
                    {product.name}
                  </span>
                  <span className="block truncate text-xs text-slate-500">
                    {product.brand || product.category || "View product category"}
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      {isFocused && query.trim() && isLoadingCatalog && (
        <p
          role="status"
          className="absolute inset-x-0 top-full z-30 mt-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 shadow-xl shadow-slate-900/10"
        >
          Searching products…
        </p>
      )}

      {isFocused && query.trim() && catalogError && (
        <div
          role="status"
          className="absolute inset-x-0 top-full z-30 mt-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-xl shadow-slate-900/10"
        >
          Product search couldn&apos;t load.{" "}
          <button
            type="button"
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => {
              catalogRequest.current = null;
              loadCatalog();
            }}
            className="font-semibold text-primaryBlue hover:underline"
          >
            Try again
          </button>
          {" or "}
          <button
            type="button"
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => router.push("/products")}
            className="font-semibold text-primaryBlue hover:underline"
          >
            browse all products
          </button>
        </div>
      )}

      {isFocused && query.trim() && catalog && matches.length === 0 && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-xl shadow-slate-900/10">
          No exact matches.{" "}
          <button
            type="button"
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => router.push("/products")}
            className="font-semibold text-primaryBlue hover:underline"
          >
            Browse all products
          </button>
        </div>
      )}
    </div>
  );
}
