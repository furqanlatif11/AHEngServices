import React from "react";
import Header from "../_components/header";
import WhyChooseUs from "../../services/_components/why-us";
import CategoryProductCatalog from "../_components/category-product-catalog";


export default function AboutPage() {
  return (
    <div>
      <Header />
      <CategoryProductCatalog category="transmitters" />
      <WhyChooseUs />
    </div>
  );
}
