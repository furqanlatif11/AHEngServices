import { Product, products } from "./products";

export function getProductsBySerials(serials: string[]): Product[] {
  return serials
    .map((serial) => products.find((p) => p.serial === serial))
    .filter((p): p is Product => Boolean(p));
}
