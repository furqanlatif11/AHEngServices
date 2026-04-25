import React from "react";
import Header from "./_components/header";
// import Details from "./_components/details";
import Services from "../_components/services";
import WhyChooseUs from "./_components/why-us";
import ConsultationBanner from "../about/_components/consultation";
import ContactForm from "../contact/_components/form";
import SolutionByIndustry from "./_components/solution-by-industry";

export default function AboutPage() {
  
  return (
    <div className="bg-blue-50">
     <Header/>
     <Services/>
     <SolutionByIndustry/>
     <ConsultationBanner title="Find Out How We Can Help Your Industry!"  subtitle="" btnText="Talk To Us" backgroundColor={true}/>
     {/* <Details/> */}
     <WhyChooseUs/>
     <ContactForm/>
    </div>
  );
}
