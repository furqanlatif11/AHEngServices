import React from "react";
import Header from "../_components/header";
import WhyChooseUs from "../../services/_components/why-us";
import ProductsList from "./_components/products-list";
import Breadcrumbs from "../../_components/breadcrumbs";


export default function AboutPage() {
  return (
    <div className="bg-blue-50">
      <Header />
      <Breadcrumbs />
      <ProductsList />
      <WhyChooseUs />
    </div>
  );
}
