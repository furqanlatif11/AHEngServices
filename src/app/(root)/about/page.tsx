import React from "react";
import About from "./_components/about";
import ProfileSection from "../_components/profile";
import History from "./_components/history";
import WhoWeAre from './_components/who-we-are';
import ConsultationBanner from "./_components/consultation";
import TestimonialCarousel from "../_components/testimonials";
import SalesInquiryForm from "../_components/contact-form";
import IndustriesWeServe from "./_components/industries-we-serve";
export default function AboutPage() {
  return (
    <>
      <About />
      <WhoWeAre/>
      <History/>
      <ProfileSection/>
      <ConsultationBanner title="Optimize Your Industrial Processes with Expert Automation!" subtitle="" backgroundColor={true}/>
      <IndustriesWeServe/>
      <TestimonialCarousel/>
      <SalesInquiryForm/>

    </>
  );
}
