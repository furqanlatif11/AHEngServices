"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaRegCompass, FaRegCheckCircle, FaRegLightbulb } from "react-icons/fa";

const AboutSection = () => {
  return (
    <section className="relative bg-white py-24 px-6 md:px-12 overflow-hidden">
      {/* Decorative floating elements */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-tertiary rounded-full blur-[10px] z-10 translate-x-[-50%] translate-y-[-30%]" />
      <div className="absolute top-[30%] right-0 w-96 h-96 bg-blue-tertiary rounded-full blur-[10px] z-10 translate-x-[40%]" />
      <div className="absolute bottom-0 left-[15%] w-72 h-72 bg-blue-tertiary/10 rounded-full blur-[100px] -z-10 translate-y-[40%]" />
      <div className="absolute bottom-[-80px] right-[20%] w-64 h-64 bg-blue-tertiary/20 rounded-full blur-[90px] -z-10" />

      {/* Optional backdrop circle glow behind content */}
      <div className="absolute top-10 left-0 w-72 h-60 bg-primaryBlue/10 rounded-full blur-[20px] z-10" />
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-primaryBlue/10 rounded-full blur-[20px] z-10" />

      {/* Main content */}
      <div className="customWidth mx-auto">
        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-primaryDark mt-10 mb-6 leading-tight"
        >
          We don&apos;t just automate <span className="text-primaryBlue">industries</span>,<br />
          we engineer <span className="underline decoration-primaryBlue/50 underline-offset-4">possibilities</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 max-w-3xl mb-16"
        >
          With over 20 years of hands-on experience, A. H. Engineering Services stands at the crossroads of innovation and execution — bringing real-world solutions to life across Pakistan’s key industrial sectors.
        </motion.p>

        {/* Core Pillars */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: <FaRegCompass size={26} />,
              title: "Vision-Driven",
              desc: "We lead with foresight, always building for what comes next.",
            },
            {
              icon: <FaRegCheckCircle size={26} />,
              title: "Proven Delivery",
              desc: "From sugar mills to refineries — our track record speaks for itself.",
            },
            {
              icon: <FaRegLightbulb size={26} />,
              title: "Creative Engineering",
              desc: "We solve the toughest problems with custom-built automation.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition bg-white"
            >
              <div className="text-primaryBlue mb-3">{item.icon}</div>
              <h4 className="text-xl font-semibold text-primaryDark mb-2">{item.title}</h4>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Floating Statement Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-primaryDark text-white px-8 py-10 rounded-2xl shadow-lg overflow-hidden text-center"
        >
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-primaryBlue/30 rounded-full blur-[30px] z-10" />
          <h3 className="text-2xl md:text-3xl font-semibold mb-4">
            Our Mission is Clear
          </h3>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            To empower industries through tailored automation, data-driven decisions, and the highest standards of safety, precision, and trust.
          </p>
          <Link
            href="/products"
            className="inline-block mt-6 text-secondaryBlue font-semibold underline underline-offset-4 hover:text-primaryBlue transition"
          >
            Discover Products We Offers →
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
