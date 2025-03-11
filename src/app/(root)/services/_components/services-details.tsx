'use client';

import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    id: 1,
    title: "Industrial Automation",
    description:
      "We offer cutting-edge automation systems for factories, enhancing productivity and reducing human error. Our solutions include robotics, conveyor systems, and AI-powered production lines to increase efficiency and minimize downtime.",
    image: "/assets/images/automation.jpg",
  },
  {
    id: 2,
    title: "Process Optimization",
    description:
      "Maximize your operational efficiency with our process optimization services. We apply advanced data analytics and machine learning to analyze your production processes and identify areas for improvement, ensuring faster, smarter, and more cost-effective operations.",
    image: "/assets/images/process-optimization.jpg",
  },
  {
    id: 3,
    title: "Energy Efficiency Solutions",
    description:
      "We provide energy-saving solutions that reduce your consumption and enhance sustainability. Our smart grids, automated energy systems, and real-time monitoring help industries save on costs and meet environmental regulations.",
    image: "/assets/images/energy-efficiency.jpg",
  },
  {
    id: 4,
    title: "Smart Manufacturing",
    description:
      "Transform your manufacturing processes with the Internet of Things (IoT) and smart factory systems. Our solutions include predictive maintenance, real-time monitoring, and data-driven decision-making tools to optimize production lines and reduce costs.",
    image: "/assets/images/smart-manufacturing.jpg",
  },
];

const ServicesPage = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">Our Services</h2>

        {services.map((service, index) => (
          <motion.div
            key={service.id}
            className={`grid grid-cols-1 md:grid-cols-2 gap-12 my-12 ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 * index }}
            viewport={{ once: true }}
          >
            {/* Left Side: Text */}
            <div className="flex flex-col justify-center space-y-6">
              <h3 className="text-3xl font-bold text-gray-800">{service.title}</h3>
              <p className="text-lg text-gray-600">{service.description}</p>
              <ul className="space-y-4 text-gray-600">
                <li><strong>Key Benefits:</strong> Increased efficiency, reduced downtime, and improved safety.</li>
                <li><strong>Technologies Used:</strong> AI, IoT, Robotics, Machine Learning, Automation Systems.</li>
                <li><strong>Industries Served:</strong> Manufacturing, Energy, Oil & Gas, and more.</li>
              </ul>
            </div>

            {/* Right Side: Image */}
            <div className="relative">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesPage;
