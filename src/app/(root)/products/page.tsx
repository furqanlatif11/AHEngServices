"use client";
import React from "react";
import Header from "./_components/header";

import FeaturedProduct from "./_components/featured-products";
import ServiceFloatingNav from "../_components/sercviefloatingnav";
import WhyChooseUs from "../services/_components/why-us";
import Breadcrumbs from "../_components/breadcrumbs";

export default function AboutPage() {
  return (
    <div className="">
      <Header />
      <Breadcrumbs />
      <FeaturedProduct />
      <WhyChooseUs />
      <ServiceFloatingNav />
    </div>
  );
}
