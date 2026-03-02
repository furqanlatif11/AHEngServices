import React from "react";
import ConsultationBanner from "../../about/_components/consultation";
import WhyChooseUs from "../../services/_components/why-us";
import Header from "./_components/header";
import ServiceFloatingNav from "../../_components/sercviefloatingnav";
import WhatWeDoInCommissioning from "./_components/what-we-do";
import RiskAwarenessSection from "./_components/riskAwareness";
import Breadcrumbs from "../../_components/breadcrumbs";

export default function AboutPage() {
  return (
    <div className="">
      <Header />
      <Breadcrumbs />
      <RiskAwarenessSection />
      <WhatWeDoInCommissioning />
      <ConsultationBanner
        title="Need Market Leading Commisioning Services?"
        subtitle="Ensure a seamless and efficient commisioning process with our industry experts. Get professional support to set up your automation systems flawlessly. Book a consultation session today!"
        backgroundColor={false}
      />
      <WhyChooseUs />
      <ServiceFloatingNav />
    </div>
  );
}
