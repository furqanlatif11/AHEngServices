import { getProductCategoryMetadata } from "../product-category-seo";

export const metadata = getProductCategoryMetadata("level-sensors");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
