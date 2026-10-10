import { getProductCategoryMetadata } from "../product-category-seo";

export const metadata = getProductCategoryMetadata("temperature-sensors");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
