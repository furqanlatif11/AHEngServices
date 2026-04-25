import React from "react";
import {
  Terminal,
  Cpu,
  Settings,
  Network,
  SlidersHorizontal,
  Cable,
  Loader2,
  Wrench,
} from "lucide-react";

const services = [
  {
    icon: <Cpu className="h-8 w-8 text-primaryDark" />,
    title: "PLC & HMI Installation",
    description:
      "Installation and configuration of Programmable Logic Controllers and Human Machine Interfaces.",
  },
  {
    icon: <Terminal className="h-8 w-8 text-primaryDark" />,
    title: "SCADA System Setup",
    description:
      "Setup and integration of SCADA systems for centralized monitoring and control.",
  },
  {
    icon: <SlidersHorizontal className="h-8 w-8 text-primaryDark" />,
    title: "Field Instrument Wiring",
    description:
      "Wiring of sensors, actuators, transmitters and loop checks for accurate signal flow.",
  },
  {
    icon: <Settings className="h-8 w-8 text-primaryDark" />,
    title: "Control Panel Fabrication",
    description:
      "Fabrication and wiring of custom control panels to suit your process needs.",
  },
  {
    icon: <Cable className="h-8 w-8 text-primaryDark" />,
    title: "Cable Tray & Termination",
    description:
      "Cable laying, tray management, and termination with labeling and documentation.",
  },
  {
    icon: <Wrench className="h-8 w-8 text-primaryDark" />,
    title: "Pneumatic & Hydraulic Setup",
    description:
      "Installation of pneumatic and hydraulic control lines for industrial machinery.",
  },
  {
    icon: <Network className="h-8 w-8 text-primaryDark" />,
    title: "Industrial Networking",
    description:
      "Networking solutions using Ethernet/IP, Modbus, Profibus, and industrial protocols.",
  },
  {
    icon: <Loader2 className="h-8 w-8 text-primaryDark" />,
    title: "Commissioning & Testing",
    description:
      "Final system testing, loop checks, and commissioning to ensure operational readiness.",
  },
];

const InstallationServices: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 customWidth">
        <h2 className="sectionHeading font-bold text-center text-primaryDark mb-4">
          Our Installation Services
        </h2>
        <p className="text-center text-primaryDark mb-12 max-w-2xl mx-auto">
          We offer a wide range of industrial automation installation services
          tailored to your plant’s specific requirements.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-gray-50 p-6 rounded-2xl border hover:shadow-md transition duration-300"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-primaryDark mb-2">
                {service.title}
              </h3>
              <p className="text-primaryDark text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstallationServices;
