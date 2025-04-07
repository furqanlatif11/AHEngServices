import React from "react";
import Header from "./_components/header";
import InstallationProcess from "../installation/_components/process";
import ConsultationBanner from "../../about/_components/consultation";
import WhyChooseUs from "../../services/_components/why-us";
import InstallationServices from "./_components/install-service";
import ServiceFloatingNav from "../../_components/sercviefloatingnav";

export default function AboutPage() {
  return (
    <div className="bg-blue-50">
      <Header />
      <InstallationServices/>
      <InstallationProcess />
      <ConsultationBanner
        title="Need Expert Installation Services?"
        subtitle="Ensure a seamless and efficient installation process with our industry experts. Get professional support to set up your automation systems flawlessly. Book a consultation session today!"
        backgroundColor={false}
      />
      <WhyChooseUs />
      <ServiceFloatingNav/>
    </div>
  );
}
