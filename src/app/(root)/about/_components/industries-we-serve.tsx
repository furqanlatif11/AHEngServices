// components/IndustriesWeServe.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import "swiper/css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const industryPairs = [
  {
    title: "Manufacturing & Process Automation",
    backgroundImage: "/assets/images/manufacturingImg.png",
  },
  {
    title: "Oil & Gas & Power",
    backgroundImage: "/assets/images/powerPlant.png",
  },
  {
    title: "Checmical Industries",
    backgroundImage: "/assets/images/chemicalsImg.png",
  },
  {
    title: "Smart Manufacturing",
    backgroundImage: "/assets/images/smartManufacturing.png",
  },
  {
    title: "Food & Beverage",
    backgroundImage: "/assets/images/food&beverage.png",
  },
  {
    title: "Automobiles Indutry",
    backgroundImage: "/assets/images/autoMobile.png",
  },
  {
    title: "Sugar Industry & Flour Industry",
    backgroundImage: "/assets/images/SugarMill.png",
  },
  {
    title: "Distellery & Textiles Industry",
    backgroundImage: "/assets/images/DistilleryPlant.png",
  },
];

const IndustriesWeServe: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    arrows: false,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };
  return (
    <section className="bg-primaryDark py-20 text-white">
      <div className="customWidth mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="sectionHeading text-white">Industries We Serve</h2>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            With decades of expertise, we deliver automation solutions across
            diverse sectors. Choose an industry to inquire about our services.
          </p>
        </motion.div>

        {/* Swiper Slider */}
        <Slider {...settings}>
          {industryPairs.map((item, index) => (
            <div key={index} className="px-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white/5  group  rounded-2xl rounded-tr-[50px] p-6 backdrop-blur-md shadow-xl h-96 flex flex-col justify-between"
                style={{
                  backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${item.backgroundImage})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                }}
              >
                <div className="mt-auto relative overflow-hidden group">
                  {/* Title */}
                  <h3 className="text-lg font-semibold text-white mb-0 transition-all duration-300 group-hover:mb-10">
                    {item.title}
                  </h3>

                  {/* Button */}
                  <button
                    onClick={() => {
                      setSelectedIndustry(item.title);
                      setOpen(true);
                    }}
                    className="absolute bottom-0 left-16 transform -translate-x-1/2 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-in-out text-sm border border-primaryBlue px-4 py-2 rounded-full w-32 bg-white text-primaryBlue hover:bg-primaryBlue hover:text-white"
                  >
                    Share Inquiry
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </Slider>

        {/* Inquiry Modal */}
        {open && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
            <div className="bg-white p-8 rounded-lg w-full max-w-4xl relative">
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl"
                onClick={() => setOpen(false)}
              >
                ×
              </button>

              <h3 className="text-2xl font-bold mb-6 text-primaryDark">
                Share Inquiry
              </h3>

              <form className="space-y-6">
                {/* First row: Name, Email, Phone */}
                <div className="flex flex-col md:flex-row gap-4">
                  <input
                    className="flex-1 border p-2 rounded"
                    placeholder="Full Name"
                    required
                  />
                  <input
                    className="flex-1 border p-2 rounded"
                    placeholder="Email Address"
                    type="email"
                    required
                  />
                  <input
                    className="flex-1 border p-2 rounded"
                    placeholder="Phone Number"
                    type="tel"
                    required
                  />
                </div>

                {/* Second row: Industry & File Upload */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <label className="text-sm text-primaryDark block mb-1">
                      Selected Industry
                    </label>
                    <input
                      className="w-full border p-2 rounded bg-blue-500"
                      value={selectedIndustry || ""}
                      readOnly
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-sm text-primaryDark block mb-1">
                      Upload File
                    </label>
                    <input className="w-full" type="file" />
                  </div>
                </div>

                {/* Third row: Message textarea */}
                <div>
                  <textarea
                    className="w-full border p-2 rounded"
                    placeholder="Your message..."
                    rows={4}
                    required
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="bg-primaryBlue text-white px-6 py-2 w-full rounded hover:bg-primaryDark transition"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default IndustriesWeServe;
