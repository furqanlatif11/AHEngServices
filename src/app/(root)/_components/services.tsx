"use client";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCogs,
  faTools,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";
import ConsultationModal from "./consultation-modal"; // Import modal component

const Services: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      className="py-20"
      style={{
        backgroundImage: `url('/assets/images/IndustriesAutomation.png')`,
        backgroundSize: "cover",
        backgroundPosition: "top",
      }}
    >
      <div className="container customWidth mx-auto px-6 lg:px-0">
        {/* Header Section */}
        <div className="text-center">
          <h2 className="sectionHeading font-bold text-white">
            Industrial Automation Solutions
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-white">
            Delivering cutting-edge industrial automation services to enhance productivity, safety, and efficiency.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
          <ServiceCard
            icon={faCogs}
            title="Automation Solutions"
            services={[
              "Custom automation solutions",
              "Integration with existing systems",
              "AI-driven process optimization",
              "SCADA & PLC Programming",
            ]}
          />
          <ServiceCard
            icon={faTools}
            title="Installation & Commissioning"
            services={[
              "Field Instruments Setup",
              "PLC & HMI Configuration",
              "AC Servo Drives Installation",
              "SCADA System Implementation",
            ]}
          />
          <ServiceCard
            icon={faWrench}
            title="Technical Services & Support"
            services={[
              "Troubleshooting & maintenance",
              "System calibration",
              "Remote & onsite support",
              "Upgrades & retrofitting",
            ]}
          />
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-primaryRed text-white px-6 py-3 rounded-lg text-lg font-medium shadow-md hover:bg-hoverRed transition"
          >
            Get a Free Consultation
          </button>
        </div>
      </div>

      {/* Consultation Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

// Reusable Service Card Component
const ServiceCard = ({
  icon,
  title,
  services,
}: {
  icon: any;
  title: string;
  services: string[];
}) => (
  <div className="bg-white shadow-lg rounded-lg p-6 border border-blue-600">
    <div className="flex items-center mb-4 ">
      <FontAwesomeIcon icon={icon} size="2x" className="text-blue-600 mr-4" />
      <h3 className="cardTitle22 font-semibold text-gray-800">{title}</h3>
    </div>
    <ul className="list-disc list-inside text-[#222222] text-sm space-y-2">
      {services.map((service, index) => (
        <li key={index}>{service}</li>
      ))}
    </ul>
  </div>
);

export default Services;
