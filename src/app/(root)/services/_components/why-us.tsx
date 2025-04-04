'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaTools, FaIndustry, FaRobot, FaAward } from 'react-icons/fa';

const stats = [
  { id: 1, value: '1500+', label: 'Successful Projects' },
  { id: 2, value: '99%', label: 'Client Satisfaction' },
  { id: 3, value: '20+', label: 'Industries Served' },
  { id: 4, value: '25+', label: 'Years of Experience' },
];

const features = [
  { id: 1, icon: <FaTools size={40} />, title: 'Expert Engineers', text: 'Certified professionals delivering cutting-edge automation.' },
  { id: 2, icon: <FaIndustry size={40} />, title: 'Industry Experience', text: 'Decades of experience across manufacturing, energy, and oil & gas.' },
  { id: 3, icon: <FaRobot size={40} />, title: 'Innovative Solutions', text: 'Utilizing AI, IoT, and robotics for smart manufacturing.' },
  { id: 4, icon: <FaAward size={40} />, title: 'Proven Success', text: 'Recognized for excellence in industrial automation.' },
];

const WhyChooseUs = () => {
  return (
    <section className="customWidth ">
      <div className="max-w-screen-xl mx-auto px-6 text-center py-10">
        {/* Header Section */}
        <motion.h2 
          className="sectionHeading font-bold text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Why Choose Us?
        </motion.h2>
        <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
          Trusted by top industries, we provide cutting-edge automation solutions tailored to your business needs.
        </p>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {stats.map((stat) => (
            <motion.div 
              key={stat.id} 
              className="bg-white p-6 rounded-lg shadow-md text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 * stat.id }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-primaryRed">{stat.value}</h3>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature) => (
            <motion.div 
              key={feature.id} 
              className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 * feature.id }}
              viewport={{ once: true }}
            >
              <div className="text-primaryBlue mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 mt-2">{feature.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        {/* <motion.div 
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <a href="/contact" className="bg-primaryBlue text-white px-8 py-3 rounded-lg text-lg font-medium shadow-md hover:bg-blue-600 transition">
            Get a Free Consultation
          </a>
        </motion.div> */}
      </div>
    </section>
  );
};

export default WhyChooseUs;
