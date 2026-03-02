import React from "react";
import Header from "./_components/header";
// import Details from "./_components/details";
import Services from "../_components/services";
import WhyChooseUs from "./_components/why-us";
import ConsultationBanner from "../about/_components/consultation";
import ContactForm from "../contact/_components/form";
import SolutionByIndustry from "./_components/solution-by-industry";
import Breadcrumbs from "../_components/breadcrumbs";

export default function AboutPage() {
  return (
    <div className="">
      <Header />
      <Breadcrumbs/>
      <Services />
      <SolutionByIndustry />
      <ConsultationBanner
        title="Maximize Your Industrial Efficiency Today!"
        subtitle="Our experts provide tailored solutions in automation, commissioning, and system integration. Let’s analyze your needs and deliver results that improve productivity and reduce downtime."
        btnText="Get Expert Advice"
        backgroundColor={true}
      />

      <WhyChooseUs />
      <ContactForm />
    </div>
  );
}
