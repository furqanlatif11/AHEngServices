import React from "react";
import Header from "./_components/header";
import InstallationProcess from "../installation/_components/process";
import ConsultationBanner from "../../about/_components/consultation";
import WhyChooseUs from "../../services/_components/why-us";
import InstallationServices from "./_components/install-service";
import ServiceFloatingNav from "../../_components/sercviefloatingnav";
import Breadcrumbs from "../../_components/breadcrumbs";


export default function AboutPage() {
  return (
    <div >
      <Header />
      <Breadcrumbs />
      <InstallationServices/>
      <InstallationProcess />
       <ConsultationBanner
        title="Need Expert Installation Support?"
        subtitle="Get professional assistance to deploy your automation systems safely and efficiently. Book a consultation today!"
        backgroundColor={false}
      />
      <WhyChooseUs />
      <ServiceFloatingNav/>
    </div>
  );
}
