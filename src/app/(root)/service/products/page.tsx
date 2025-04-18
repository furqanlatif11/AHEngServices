import React from "react";
import ConsultationBanner from "../../about/_components/consultation";
import WhyChooseUs from "../../services/_components/why-us";
import Header from "./_components/header";
import CommissioningProcess from "./_components/process";
// import CommissioningTools from "./_components/tools";
import ServiceFloatingNav from "../../_components/sercviefloatingnav";
import WhatWeDoInCommissioning from "./_components/what-we-do";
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
