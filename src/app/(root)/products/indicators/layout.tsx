import { getProductCategoryMetadata } from "../product-category-seo";

export const metadata = getProductCategoryMetadata("indicators");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
