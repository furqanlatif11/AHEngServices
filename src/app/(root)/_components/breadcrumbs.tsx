"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const BASE_URL = "https://www.ahengineeringservices.com";

interface BreadcrumbsProps {
  customLabels?: Record<string, string>;
  className?: string;
}

export default function Breadcrumbs({
  customLabels = {},
  className = "",
}: BreadcrumbsProps) {
  const pathname = usePathname();

  const pathSegments = pathname.split("/").filter((segment) => segment !== "");

  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = "/" + pathSegments.slice(0, index + 1).join("/");

    const label =
      customLabels[segment] ||
      segment.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

    return { href, label };
  });

  // JSON-LD Structured Data for BreadcrumbList - Optimized for Google
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BASE_URL}/`,
      },
      ...breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: crumb.label,
        item: `${BASE_URL}${crumb.href}`,
      })),
    ],
  };

  return (
    <>
      {/* Structured Data for Search Engines */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <nav
        aria-label="Breadcrumb navigation"
        className={`customWidth text-sm ${className}`}
      >
        <ol className="flex flex-wrap items-center gap-2 text-primaryBlue my-6">
          <li>
            <Link
              href="/"
              title="Go to home page"
              className="hover:text-gray-600 transition-colors duration-200 font-medium"
            >
              Home
            </Link>
          </li>

          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;

            return (
              <li key={crumb.href} className="flex items-center gap-2">
                <ChevronRight size={14} aria-hidden="true" />

                {isLast ? (
                  <span
                    className="text-gray-600 cursor-default"
                    aria-current="page"
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    title={`Go to ${crumb.label}`}
                    className="hover:text-gray-600 transition-colors duration-200 font-medium"
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
