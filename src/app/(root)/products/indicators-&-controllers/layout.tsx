import { getProductCategoryMetadata } from "../product-category-seo";

export const metadata = getProductCategoryMetadata("indicators-&-controllers");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
