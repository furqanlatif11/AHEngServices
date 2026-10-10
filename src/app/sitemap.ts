import type { MetadataRoute } from "next";
import { PROJECTS } from "./(root)/_components/projects-data";
import { PRODUCT_CATEGORY_SLUGS } from "./(root)/products/product-category-seo";
import { SERVICE_PAGES } from "./(root)/service/service-data";

const BASE_URL = "https://www.ahengineeringservices.com";

const STATIC_PAGES = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/products",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PAGES,
    ...Object.values(SERVICE_PAGES).map((service) => `/service/${service.slug}`),
    ...PRODUCT_CATEGORY_SLUGS.map((category) => `/products/${category}`),
    ...PROJECTS.map((project) => `/projects/${project.slug}`),
  ];

  return [...new Set(paths)].map((path) => ({
    url: new URL(path, BASE_URL).toString(),
  }));
}
