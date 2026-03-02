"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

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

  // JSON-LD Structured Data
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: process.env.NEXT_PUBLIC_SITE_URL || "",
      },
      ...breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: crumb.label,
        item: (process.env.NEXT_PUBLIC_SITE_URL || "") + crumb.href,
      })),
    ],
  };
const disabled = true; // or based on condition
  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <nav
        aria-label="Breadcrumb "
        className={`customWidth text-sm ${className} `}
      >
        <ol className="flex flex-wrap items-center gap-2 text-primaryBlue my-6">
          <li>
            <Link
              href="/"
              className="hover:text-gray-600 transition-colors duration-200"
            >
              Home
            </Link>
          </li>

          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;

            return (
              <li key={crumb.href} className="flex items-center gap-2">
                <ChevronRight size={14} />

                {isLast || disabled ? (
                  <span className="text-gray-400 cursor-default">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="hover:text-gray-600 transition-colors duration-200"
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
