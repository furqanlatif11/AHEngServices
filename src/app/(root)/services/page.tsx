import React from "react";
import Header from "./_components/header";
import Details from "./_components/details";
import ServicesDetail from "./_components/services-details";
// import AutomationServices from "./_components/automation-services";
import Services from "../_components/services";

export default function AboutPage() {
  return (
    <div className="bg-blue-50">
     <Header/>
     <Services/>
     {/* <AutomationServices/> */}
     <Details/>
     <ServicesDetail/>
    </div>
  );
}
