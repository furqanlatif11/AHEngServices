import React from "react";
import About from "./_components/about";
import History from "./_components/history";
import WhoWeAre from './_components/who-we-are';
import ConsultationBanner from "./_components/consultation";
import TestimonialCarousel from "../_components/testimonials";
import IndustriesWeServe from "./_components/industries-we-serve";
import ContactForm from "../contact/_components/form";
import WhatsAppPromo from "../_components/whatsapp-channel";
import Breadcrumbs from "../_components/breadcrumbs";
export default function AboutPage() {
  return (
    <>
      <About />
      <Breadcrumbs/>
      <WhoWeAre/>
      <History/>
      <WhatsAppPromo/>
      <IndustriesWeServe/>
      <ConsultationBanner title="Want To Optimize Your Industrial Processes with Expert Automation?" subtitle="" backgroundColor={true}/>
      <TestimonialCarousel/>
      <ContactForm/>

    </>
  );
}
