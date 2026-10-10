import { getProductCategoryMetadata } from "../product-category-seo";

export const metadata = getProductCategoryMetadata("pressure-switches");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
