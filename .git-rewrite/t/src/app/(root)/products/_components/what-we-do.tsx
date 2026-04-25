import React from "react";
import Image from "next/image";

const WhatWeDoInCommissioning: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="customWidth mx-auto text-center">
        <h2 className="sectionHeading font-bold mb-6">
          What We Do in Commissioning
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left side: Image */}
          <div className="w-full md:w-1/2">
            <Image
              src="/images/commissioning-image.jpg" // Replace with your actual image
              alt="Commissioning Process"
              width={500}
              height={300}
              className="rounded-lg shadow-lg"
            />
          </div>

          {/* Right side: Content */}
          <div className="w-full md:w-1/2 text-left">
            <p className=" text-[#222222] mb-4">
              At A.H. Engineering Services, we specialize in providing
              comprehensive commissioning services that ensure your automation
              systems are not only operational but also optimized for maximum
              performance. Whether you are commissioning a new installation or
              upgrading an existing system, we follow a meticulously structured
              process designed to minimize downtime, enhance system
              functionality, and ensure long-term reliability.
            </p>
            <p className=" text-[#222222] mb-4">
              Our experienced team of technicians and engineers is dedicated to
              delivering the highest quality service. We begin by conducting a
              thorough assessment of your system&rsquo;s design, installation, and
              performance requirements. From there, we move into the
              verification and testing stages, where each component is checked
              for compliance with your specifications.
            </p>
          </div>
        </div>
        <div>
          <h3 className="sectionHeading font-semibold text-primaryDark mt-20 mb-4">
            Our Commissioning Process
          </h3>
          <p className="text-gray-700 mb-6">
            The commissioning process involves several critical stages, from
            installation verification to full system optimization. We follow a
            standardized approach to ensure that every aspect of the system is
            ready for operation, and potential risks are mitigated.
          </p>

          <div className="space-y-8">
            {/* Row 1 (Steps 1 to 4) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-center items-center">
              <div className="border border-primaryBlue rounded-lg px-6 py-4 flex flex-col items-center">
                <h3 className="font-bold text-lg mb-2">Step 1:</h3>
                <span className="text-gray-700 font-semibold text-md">
                  Initial System Inspection
                </span>
              </div>

              <div className="border border-primaryBlue rounded-lg px-6 py-4 flex flex-col items-center">
                <h3 className="font-bold text-lg mb-2">Step 2:</h3>
                <span className="text-gray-700 font-semibold text-md">
                  Point-to-Point Verification
                </span>
              </div>

              <div className="border border-primaryBlue rounded-lg px-6 py-4 flex flex-col items-center">
                <h3 className="font-bold text-lg mb-2">Step 3:</h3>
                <span className="text-gray-700 font-semibold text-md">
                  I/O Loop Testing
                </span>
              </div>

              <div className="border border-primaryBlue rounded-lg px-6 py-4 flex flex-col items-center">
                <h3 className="font-bold text-lg mb-2">Step 4:</h3>
                <span className="text-gray-700 font-semibold text-md">
                  Instrument Calibration
                </span>
              </div>
            </div>

            {/* Row 2 (Steps 5 to 8 - reversed order) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-center items-center">
              <div className="border border-primaryBlue rounded-lg px-6 py-4 flex flex-col items-center">
                <h3 className="font-bold text-lg mb-2">Step 5:</h3>
                <span className="text-gray-700 font-semibold text-md">
                  SCADA & HMI Integration
                </span>
              </div>

              <div className="border border-primaryBlue rounded-lg px-6 py-4 flex flex-col items-center">
                <h3 className="font-bold text-lg mb-2">Step 6:</h3>
                <span className="text-gray-700 font-semibold text-md">
                  Safety System Validation
                </span>
              </div>

              <div className="border border-primaryBlue rounded-lg px-6 py-4 flex flex-col items-center">
                <h3 className="font-bold text-lg mb-2">Step 7:</h3>
                <span className="text-gray-700 font-semibold text-md">
                  System Optimization
                </span>
              </div>

              <div className="border border-primaryBlue rounded-lg px-6 py-4 flex flex-col items-center">
                <h3 className="font-bold text-lg mb-2">Step 8:</h3>
                <span className="text-gray-700 font-semibold text-md">
                  Post-Commissioning Support
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="text-start">
          <h3 className="text-2xl font-semibold text-primaryDark mt-8 mb-4">
            Why Our Commissioning is Different
          </h3>
          <p className="text-gray-700 mb-6">
            Our commissioning process is designed to be thorough, transparent,
            and highly efficient. Unlike other service providers, we focus on:
          </p>
          <ul className="list-inside list-disc text-gray-700 space-y-2">
            <li>
              🚀 **Minimizing Downtime**: We ensure the commissioning process is
              completed swiftly and accurately, minimizing any potential
              disruptions to your operations.
            </li>
            <li>
              🔧 **Expert Technicians**: Our team is made up of highly
              experienced professionals with deep technical knowledge and
              industry certifications.
            </li>
            <li>
              📈 **Performance Verification**: We don’t just test for
              functionality — we also ensure that your system performs optimally
              and meets the performance goals outlined at the beginning of the
              project.
            </li>
            <li>
              💼 **Comprehensive Documentation**: We provide clear and detailed
              commissioning reports that include test results, system
              configurations, and any adjustments made during the process.
            </li>
          </ul>
        </div> */}
      </div>
    </section>
  );
};

export default WhatWeDoInCommissioning;
