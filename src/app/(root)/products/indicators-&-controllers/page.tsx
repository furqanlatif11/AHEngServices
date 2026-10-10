import React from "react";
import Header from "../_components/header";
import WhyChooseUs from "../../services/_components/why-us";
import CategoryProductCatalog from "../_components/category-product-catalog";


export default function AboutPage() {
  return (
    <div className="bg-blue-50">
      <Header />
      <CategoryProductCatalog category="indicators-&-controllers" />
      <WhyChooseUs />
    </div>
  );
}
