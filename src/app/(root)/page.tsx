import { Metadata } from "next";
import React from "react";
import HeroSection from "./_components/herosection"; // Import HeroSection
import Mission from "./_components/mission";
import Services from "./_components/services";
import TechnologiesMarquee from "./_components/technologies";
import WorkingModel from "./_components/working-model";
import FeaturedProducts from "./_components/featured-product";
import ProfileSection from "./_components/profile";
import Testimonial from "./_components/testimonials";
import TopClients from "./_components/clients";
import Faq, { FAQItem } from "./_components/faq";
import ConsultationBanner from "./about/_components/consultation";
import ContactForm from "./contact/_components/form";
import IndustriesWeServe from "./about/_components/industries-we-serve";

// Metadata for SEO
export const metadata: Metadata = {
  title:
    "A.H. Engineering Services | Reliable Industrial Automation Solutions Providing Company",
  description:
    "Providing top-notch industrial solutions with automation and expertise.",
  keywords: [
    "Industrial Solutions",
    "Automation",
    "Engineering Services",
    "AH Engineering",
    "SCADA",
    "PLC",
  ],
  openGraph: {
    title:
      "A.H. Engineering Services | Reliable Industrial Automation Solutions Providing Company",
    description:
      "Providing top-notch industrial solutions with automation and expertise.",
    url: "https://ahengineeringservices.com",
    images: [
      {
        url: "/assets/images/ahEngineeringServicesOGImage.webp",
        width: 1200,
        height: 630,
        alt: "A. H. Engineering Services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "A.H. Engineering Services | Reliable Industrial Automation Solutions Providing Company",
    description:
      "Providing top-notch industrial solutions with automation and expertise.",
    images: ["/assets/images/ahEngineeringServicesOGImage.webp"],
  },
  icons: {
    icon: "/assets/images/favicon_AHE_N.svg",
  },
  alternates: {
    canonical: "https://ahengineeringservices.com/",
  },
};

const faqData: FAQItem[] = [
  {
    question: "What industries do you serve with your automation solutions?",
    answer:
      "We serve a wide range of industries including oil & gas, pharmaceuticals, food & beverage, water treatment, power generation, and manufacturing. Our solutions are always customized to meet specific industry requirements.",
  },
  {
    question: "Can automation really reduce operational costs?",
    answer:
      "Absolutely! By automating repetitive and manual processes, companies can significantly reduce errors, improve efficiency, and cut labor and energy costs over time.",
  },
  {
    question: "How long does it take to install a complete automation system?",
    answer:
      "The installation time depends on the size and complexity of the project. A basic system may take a few days, while a large-scale industrial setup can take several weeks, including testing and commissioning.",
  },
  {
    question: "Do you offer training for our staff after installation?",
    answer:
      "Yes, we provide hands-on training sessions and user manuals to ensure your team is fully comfortable operating and maintaining the installed systems.",
  },
  {
    question: "Is remote monitoring and control possible with your systems?",
    answer:
      "Yes, our modern automation systems support remote access, real-time monitoring, and control through secure cloud-based dashboards or dedicated mobile apps.",
  },
  {
    question:
      "What makes your company different from other automation service providers?",
    answer:
      "We combine deep industry expertise with a passion for innovation. Our team doesn’t just install systems — we craft end-to-end smart solutions that grow with your business.",
  },
];
// Homepage Component
export default function Home() {
  return (
    <>
      <HeroSection />
      <ProfileSection />
      <Mission />
      <FeaturedProducts />
      <Services />
      <TechnologiesMarquee />
      <IndustriesWeServe />
      <TopClients />
      <WorkingModel />
      <Testimonial />
      <ConsultationBanner
        title="WE'RE HERE FOR YOU"
        subtitle=""
        backgroundColor={true}
      />
      <Faq data={faqData} />
      <ContactForm />
    </>
  );
}
