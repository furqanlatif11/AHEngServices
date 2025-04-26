"use client";
import React from "react";
import Header from "./_components/header";

import FeaturedProduct from "./_components/featured-products";
import ServiceFloatingNav from "../_components/sercviefloatingnav";
import WhyChooseUs from "../services/_components/why-us";

export default function AboutPage() {
  return (
    <div className="bg-blue-50">
      <Header />
      <FeaturedProduct />
      <WhyChooseUs />
      <ServiceFloatingNav />
    </div>
  );
}
