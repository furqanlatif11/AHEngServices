import React from "react";
import ConsultationBanner from "../../about/_components/consultation";
import WhyChooseUs from "../../services/_components/why-us";
import Header from "./_components/header";
import CommissioningProcess from "./_components/process";
// import CommissioningTools from "./_components/tools";
import ServiceFloatingNav from "../../_components/sercviefloatingnav";
import WhatWeDoInCommissioning from "./_components/what-we-do";


export default function AboutPage() {
  return (
    <div className="bg-blue-50">
      <Header />
      {/* <CommissioningProcess /> */}
      <WhatWeDoInCommissioning/>
      {/* <CommissioningTools/> */}
      <ConsultationBanner
        title="Need Market Leading Commisioning Services?"
        subtitle="Ensure a seamless and efficient commisioning process with our industry experts. Get professional support to set up your automation systems flawlessly. Book a consultation session today!"
        backgroundColor={false}
      />
      <WhyChooseUs />
      <ServiceFloatingNav/>
    </div>
  );
}
