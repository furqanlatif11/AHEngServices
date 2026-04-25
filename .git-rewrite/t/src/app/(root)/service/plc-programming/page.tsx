import React from "react";
import Header from "./_components/header";
import ConsultationBanner from "../../about/_components/consultation";
import WhyChooseUs from "../../services/_components/why-us";
import ServiceFloatingNav from "../../_components/sercviefloatingnav";
import PLCProgrammingSection from "./_components/about-plc";
import PLCProgrammingServices from "./_components/plc-services";

export default function AboutPage() {
  return (
    <div className="">
      <Header />
      <PLCProgrammingSection />
      <PLCProgrammingServices />
      <ConsultationBanner
        title="Consult With Market Leading PLC Programming Experts"
        subtitle="Optimize your automation systems with customized PLC programming solutions. Our experts provide seamless integration, troubleshooting, and system upgrades for reliable performance. Book a consultation today!"
        backgroundColor={false}
      />
      <WhyChooseUs />
      <ServiceFloatingNav />
    </div>
  );
}
