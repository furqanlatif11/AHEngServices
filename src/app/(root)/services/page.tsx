import React from "react";
import Header from "./_components/header";
import Details from "./_components/details";
import ServicesDetail from "./_components/services-details";
// import AutomationServices from "./_components/automation-services";
import Services from "../_components/services";
import WhyChooseUs from "./_components/why-us";
import ConsultationBanner from "../about/_components/consultation";

export default function AboutPage() {
  return (
    <div className="bg-blue-50">
     <Header/>
     <Services/>
     <ConsultationBanner title="Need a Custom Automation Solution?"  subtitle="Get a free consultation from our experts to ensure a seamless and efficient installation process. Let us handle the complexities professionally—Book Your Consultation Session Today!!" backgroundColor={true}/>
     {/* <AutomationServices/> */}
     <Details/>
     <ServicesDetail/>
     <WhyChooseUs/>
    </div>
  );
}
