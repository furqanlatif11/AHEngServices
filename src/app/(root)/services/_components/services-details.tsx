'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';

const services = [
  {
    id: 1,
    title: 'Industrial Automation',
    description:
      'Enhancing productivity with robotics, conveyor systems, and AI-powered production lines.',
    image: '/assets/images/automation.jpg',
  },
  {
    id: 2,
    title: 'Process Optimization',
    description:
      'Using data analytics and machine learning to improve efficiency and cost-effectiveness.',
    image: '/assets/images/process-optimization.jpg',
  },
  {
    id: 3,
    title: 'Energy Efficiency Solutions',
    description:
      'Smart grids and real-time monitoring systems to reduce energy consumption and costs.',
    image: '/assets/images/energy-efficiency.jpg',
  },
  {
    id: 4,
    title: 'Smart Manufacturing',
    description:
      'IoT-driven solutions for predictive maintenance, real-time monitoring, and automation.',
    image: '/assets/images/smart-manufacturing.jpg',
  },
];

const ServicesPage = () => {
  return (
    <section className="py-10 bg-white">
      <div className="customWidth mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900">Our Services</h2>
        <p className="text-lg text-primaryDark mt-4 max-w-3xl mx-auto">
          We provide cutting-edge solutions tailored to industry-specific needs.
        </p>
      </div>

      {/* Swiper Carousel */}
      <div className="mt-12 px-6">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="max-w-6xl mx-auto"
        >
          {services.map((service) => (
            <SwiperSlide key={service.id}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden p-6"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  width={500}
                  height={300}
                  className="w-full h-48 object-cover rounded-md"
                />
                <h3 className="text-2xl font-bold mt-4 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-primaryDark mt-2">{service.description}</p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ServicesPage;
