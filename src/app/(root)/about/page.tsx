import React from "react";
import About from "./_components/about";
import ProfileSection from "../_components/profile";
import History from "./_components/history";
import WhoWeAre from './_components/who-we-are';
import ConsultationBanner from "./_components/consultation";
export default function AboutPage() {
  return (
    <>
      <About />
      <History/>
      <WhoWeAre/>
      <ProfileSection/>
      <ConsultationBanner/>
    </>
  );
}
