"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const workingModels = [
  {
    title: "Consultation & Planning",
    description:
      "Understanding client requirements, site analysis, and feasibility studies. Ensuring the best automation strategy before implementation.",
    img: "/assets/images/Planning.png",
    points: [
      "Requirement Analysis",
      "Feasibility Studies",
      "Risk Assessment",
      "Budget & Resource Allocation",
    ],
    details:
      "The consultation and planning phase is crucial for the success of any industrial automation project. This stage involves understanding client needs, conducting a detailed site survey, and analyzing existing infrastructure to determine the feasibility of automation solutions. A comprehensive risk assessment is carried out to identify potential challenges, ensuring that the project complies with industry regulations and safety standards. Budget and resource allocation are carefully planned to optimize costs while maximizing efficiency.",
  },

  {
    title: "System Design & Development",
    description:
      "Creating detailed schematics, selecting control systems (PLC, SCADA, DCS), and integrating industrial software & hardware.",
    img: "/assets/images/SystemDesign.png",
    points: [
      "PLC & HMI Programming",
      "SCADA System Integration",
      "Circuit Design & Prototyping",
      "Safety & Compliance Checks",
    ],
    details:
      "The system design and development phase is a critical step in industrial automation, ensuring that all components function seamlessly together. This involves creating detailed schematics, electrical diagrams, and control logic tailored to the specific requirements of the facility. Engineers work on selecting the most suitable automation systems, such as Programmable Logic Controllers (PLCs), Distributed Control Systems (DCS), and Supervisory Control and Data Acquisition (SCADA) systems, to enhance efficiency and reliability. Software development includes PLC & HMI programming, communication protocol setup (Modbus, Profibus, Ethernet/IP), and database integration for real-time monitoring and reporting. Hardware integration covers sensor selection, actuator setup, and circuit design, ensuring smooth data flow and process control. ",
  },
  {
    title: "Installation & Commissioning",
    description:
      "On-site deployment of automation systems, sensor calibration, and integrating machines with control systems.",
    img: "/assets/images/Commisioning.png",
    points: [
      "Hardware Installation",
      "Field Instrument Calibration",
      "Network & Data Integration",
      "Testing & Troubleshooting",
    ],
    details:
      "The Installation & Commissioning phase is a crucial step in bringing industrial automation systems to life. It involves the precise deployment of control systems, field instruments, and industrial networking components on-site. Skilled technicians and engineers oversee the installation of programmable logic controllers (PLCs), human-machine interfaces (HMIs), sensors, actuators, and communication modules to ensure seamless integration with existing infrastructure. Once the hardware is in place, field instrument calibration is performed to guarantee accurate readings from pressure sensors, temperature probes, flow meters, and other critical devices. Network & data integration follows, involving the configuration of industrial communication protocols (Modbus, Profibus, Ethernet/IP) to enable real-time monitoring and control.",
  },
  {
    title: "Monitoring & Maintenance",
    description:
      "Ensuring long-term efficiency with predictive maintenance, remote monitoring, and system upgrades.",
    img: "/assets/images/Maintenance.png",
    points: [
      "Real-time Monitoring",
      "Remote Support",
      "Predictive Maintenance",
      "Upgrades & Optimization",
    ],
    details:
      "Industrial automation systems require continuous monitoring and proactive maintenance to ensure smooth and efficient operation. Real-time monitoring allows operators to track system performance, detect anomalies, and prevent failures before they escalate. With remote support capabilities, engineers can diagnose issues, implement software updates, and provide technical assistance without the need for on-site visits, reducing downtime and operational costs. Predictive maintenance leverages AI-driven analytics and IoT-based sensors to assess equipment health, forecast potential failures, and schedule maintenance activities before breakdowns occur. This approach minimizes unexpected downtime and extends the lifespan of critical assets. Additionally, regular upgrades and system optimization are essential to keep automation solutions up to date with the latest technology advancements, improving performance, energy efficiency, and compliance with industry standards.",
  },
];

const WorkingModel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === workingModels.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? workingModels.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="relative w-full my-20 py-16 bg-gray-100">
      <div className="container customWidth mx-auto px-6">
        <h2 className="sectionHeading font-bold text-center  mb-12">
          Our Industrial Automation Process
        </h2>
        <div className="flex justify-end mt-6 space-x-2 mb-6">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full bg-none border border-[#222222] hover:bg-gray-300 transition"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 rounded-full bg-[#222222] border border-[#222222] hover:bg-gray-300 transition"
          >
            <ChevronRight className="w-6 h-6 text-white hover:text-[#222222]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Side: Text Content */}
          <div className="text-center md:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={workingModels[currentIndex].title}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="sectionInnerHeading font-semibold text-primaryBlue">
                  {workingModels[currentIndex].title}
                </h3>
                <p className="paragraph text-gray-600 mt-4">
                  {workingModels[currentIndex].description}
                </p>

                <ul className="mt-4 space-y-2 paragraph">
                  {workingModels[currentIndex].points.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-center space-x-3 text-gray-700"
                    >
                      <span className="w-2.5 h-2.5 bg-primaryBlue rounded-full "></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="paragraph text-gray-600 mt-4">
                  {workingModels[currentIndex].details}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side: Image */}
          <div className="flex justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={workingModels[currentIndex].img}
                src={workingModels[currentIndex].img}
                alt={workingModels[currentIndex].title}
                className="w-full md:w-full h-auto object-cover rounded-lg shadow-lg"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
    </section>
  );
};

export default WorkingModel;
