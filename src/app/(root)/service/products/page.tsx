import React from "react";
import WhyChooseUs from "../../services/_components/why-us";
import Header from "./_components/header";
import ServiceFloatingNav from "../../_components/sercviefloatingnav";
import FeaturedProduct from "./_components/featured-products";


export default function AboutPage() {
  return (
    <div className="bg-blue-50">
      <Header />
     <FeaturedProduct />
      <WhyChooseUs />
      <ServiceFloatingNav/>
    </div>
  );
}
