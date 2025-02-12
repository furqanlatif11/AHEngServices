"use client";

import React from "react";
import Image from "next/image";

const About: React.FC = () => {
  return (
    <section
      className="py-16 bg-gray-100 rounded-bl-3xl rounded-br-3xl"
      style={{
        backgroundImage: `url('/assets/images/AHEAboutBackground.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="customWidth mx-auto px-6">
        {/* Headline */}
        {/* <h2 className="text-3xl md:text-5xl font-bold text-white mt-20 text-center mb-12">
          We provide Complete Industrial Solutions.
        </h2> */}

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side - About Text */}
          <div>
            <h3 className="sectionHeading font-semibold text-white mb-4">
              About AH Engineering Services
            </h3>
            <p className="text-white text-lg mb-6">
              AH Engineering Services specializes in industrial automation,
              commissioning, and field automation. With years of expertise, we
              provide state-of-the-art solutions tailored to your needs.
            </p>

            {/* <h3 className="text-2xl font-semibold text-white mb-4">
              Our Commitment
            </h3>
            <p className="text-white text-lg">
              We are committed to delivering high-quality industrial solutions
              with innovation and efficiency. Our team ensures reliability and
              precision in every project we undertake.
            </p> */}
          </div>

          {/* Right Side - Overlapping Images */}
          <div className="relative w-full h-[400px] flex justify-center items-center">
            <div className="relative w-3/4 h-[300px]">
              <Image
                src="/assets/images/Planning.png"
                alt="Industrial Work"
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="absolute w-1/2 h-[200px] -bottom-10 -right-0 md:-right-10">
              <Image
                src="/assets/images/Commisioning.png"
                alt="Automation Process"
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-lg border-4 border-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
