'use client';
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faCogs,
  faTools,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";

const Services: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    query: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    setIsModalOpen(false);
  };

  return (
    <section className=" py-20" style={{ backgroundImage: `url('/assets/images/IndustriesAutomation.png')`, backgroundSize: 'cover', backgroundPosition: 'top' }}>
      <div className="container customWidth mx-auto px-6 lg:px-0">
        {/* Header Section */}
        <div className="text-center">
          <h2 className="sectionHeading font-bold text-white">Industrial Automation Solutions</h2>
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
            className="bg-[#FF7F3E] text-white px-6 py-3 rounded-lg text-lg font-medium shadow-md hover:bg-orange-700 transition"
          >
            Get a Free Consultation
          </button>
        </div>
      </div>

      {/* Modal Component */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full relative">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-lg"
            >
              &times;
            </button>

            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Request a Consultation</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-gray-700 block text-sm font-medium">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded mt-1"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="text-gray-700 block text-sm font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded mt-1"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="text-gray-700 block text-sm font-medium">Contact Number</label>
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded mt-1"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="text-gray-700 block text-sm font-medium">Your Query</label>
                <textarea
                  name="query"
                  value={formData.query}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded mt-1 h-24"
                  placeholder="Describe your requirements"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

// Reusable Service Card Component
const ServiceCard = ({ icon, title, services, ...rest }: { icon: any; title: string; services: string[] }) => (
  <div className="bg-white shadow-lg rounded-lg p-6 border border-blue-600">
    <div className="flex items-center mb-4 ">
      <FontAwesomeIcon icon={icon} size="2x" className="text-blue-600 mr-4" />
      <h3 className="cardTitle22 font-semibold text-gray-800">{title}</h3>
    </div>
    <ul className="list-disc list-inside text-[#222222] text-sm space-y-2  ">
      {services.map((service, index) => (
        <li key={index}>{service}</li>
      ))}
    </ul>
  </div>
);

export default Services;
