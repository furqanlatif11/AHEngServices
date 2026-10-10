import { Suspense } from "react";
import dynamic from "next/dynamic";
import Mission from "./_components/mission";
import Services from "./_components/services";
import HeroSection from "./_components/herosection";

export const metadata = {
  title:
    "Industrial Automation & Control Systems in Pakistan | A.H. Engineering Services",
  description:
    "A.H. Engineering Services delivers industrial automation, PLC and SCADA integration, instrumentation, control valves, and commissioning support across Pakistan.",
  alternates: {
    canonical: "https://www.ahengineeringservices.com/",
  },
};

// ⏳ Lazy-loaded components with proper TS comments
// const ProfileSection = dynamic(() => import("./_components/profile"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const FeaturedProducts = dynamic(() => import("./_components/featured-products"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const WhatsappPromo = dynamic(() => import("./_components/whatsapp-channel"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const TechnologiesMarquee = dynamic(() => import("./_components/technologies"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const IndustriesWeServe = dynamic(() => import("./about/_components/industries-we-serve"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const TopClients = dynamic(() => import("./_components/clients"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const WorkingModel = dynamic(() => import("./_components/working-model"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const Testimonial = dynamic(() => import("./_components/testimonials"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const ConsultationBanner = dynamic(() => import("./about/_components/consultation"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const Faq = dynamic(() => import("./_components/faq"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const ContactForm = dynamic(() => import("./contact/_components/form"), { suspense: true });

// 📦 FAQ Data
const faqData = [
  {
    question: "What industries do you serve with your automation solutions?",
    answer:
      "We serve industries like oil & gas, pharma, food & beverage, water treatment, power generation, and more — all tailored to your needs.",
  },
  {
    question: "Can automation reduce operational costs?",
    answer:
      "Yes — automation minimizes errors, boosts efficiency, and reduces long-term labor and energy costs.",
  },
  {
    question: "How long does system installation take?",
    answer:
      "Smaller systems take a few days; large-scale setups can take weeks, including testing and commissioning.",
  },
  {
    question: "Do you offer post-installation training?",
    answer:
      "Absolutely. We provide on-site training and manuals for smooth operation and maintenance.",
  },
  {
    question: "Is remote monitoring supported?",
    answer:
      "Yes, our systems support real-time, secure, cloud-based dashboards and mobile monitoring.",
  },
  {
    question: "What makes your company different?",
    answer:
      "We blend deep industry expertise with innovation — crafting end-to-end smart systems that scale with your business.",
  },
];

const SectionFallback = ({ height }: { height: string }) => {
  return (
    <div
      aria-hidden="true"
      className={`sectionSpacing mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 ${height}`}
    >
      <div className="h-full min-h-40 rounded-2xl bg-slate-100/80">
        <div className="flex h-full min-h-40 items-center justify-center">
          <span className="h-1 w-16 rounded-full bg-primaryBlue/20" />
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <>
      <HeroSection />

      <div>
        <Services />

        {/* <Suspense fallback={<SectionFallback height="min-h-[400px]" />}>
          <ProfileSection />
        </Suspense> */}

        <Suspense fallback={<SectionFallback height="min-h-[420px]" />}>
          <IndustriesWeServe />
        </Suspense>

        <Suspense fallback={<SectionFallback height="min-h-[420px]" />}>
          <FeaturedProducts />
        </Suspense>

        <Suspense fallback={<SectionFallback height="min-h-[280px]" />}>
          <TopClients />
        </Suspense>

        <Suspense fallback={<SectionFallback height="min-h-[280px]" />}>
          <TechnologiesMarquee />
        </Suspense>

        <Suspense fallback={<SectionFallback height="min-h-[440px]" />}>
          <WorkingModel />
        </Suspense>

        <Mission />

        <Suspense fallback={<SectionFallback height="min-h-[380px]" />}>
          <Testimonial />
        </Suspense>

        <Suspense fallback={<SectionFallback height="min-h-[360px]" />}>
          <WhatsappPromo />
        </Suspense>

        <Suspense fallback={<SectionFallback height="min-h-[240px]" />}>
          <ConsultationBanner title="WE'RE HERE FOR YOU" subtitle="" backgroundColor={true} />
        </Suspense>

        <Suspense fallback={<SectionFallback height="min-h-[400px]" />}>
          <Faq data={faqData} />
        </Suspense>

        <Suspense fallback={<SectionFallback height="min-h-[520px]" />}>
          <ContactForm />
        </Suspense>
      </div>
    </>
  );
}
