"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import toast from "react-hot-toast";
import "swiper/css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FiCheck, FiSend, FiUpload, FiX } from "react-icons/fi";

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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    file: null as File | null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Lock background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFormData((prev) => ({ ...prev, file: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("email", formData.email);
    fd.append("phone", formData.phone);
    fd.append("industry", selectedIndustry || "");
    fd.append("message", formData.message);
    if (formData.file) fd.append("file", formData.file);

    try {
      const res = await fetch("/api/industry-inquiry", {
        method: "POST",
        body: fd,
      });
      if (res.ok) {
        toast.success("Inquiry submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          file: null,
        });
        setOpen(false);
      } else {
        toast.error("Failed to submit inquiry.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-primaryDark py-20 text-white relative">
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
            diverse sectors.
          </p>
        </motion.div>

        {/* Slider */}
        <Slider {...settings}>
          {industryPairs.map((item, index) => (
            <div key={index} className="px-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white/5 group rounded-2xl rounded-tr-[50px] p-6 backdrop-blur-md shadow-xl h-96 flex flex-col justify-between"
                style={{
                  backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${item.backgroundImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="mt-auto relative overflow-hidden group">
                  <h3 className="text-lg font-semibold text-white mb-0 transition-all duration-300 group-hover:mb-10">
                    {item.title}
                  </h3>
                  <button
                    onClick={() => {
                      setSelectedIndustry(item.title);
                      setOpen(true);
                    }}
                    className="absolute bottom-0 left-16 transform -translate-x-1/2 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-in-out text-sm border border-white px-4 py-2 rounded-full w-32 bg-primaryBlue text-white hover:bg-white hover:text-primaryBlue"
                  >
                    Share Inquiry
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </Slider>

        {/* Modal */}
        {open && (
          <div className="fixed inset-0 bg-black/70 z-[99999] flex items-center justify-center p-4">
            <div className="bg-gradient-to-b from-blue-700 to-blue-800 rounded-2xl w-full max-w-5xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              {/* Header */}
              <div className="px-6 py-4 flex items-center justify-between border-b border-white/20">
                <div className="flex items-center gap-3">
                  <FiSend className="text-white text-5xl p-3 bg-white/20 rounded-lg transition-colors" />
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-white">
                      Share Your Inquiry
                    </h3>
                    <p className="text-blue-200 text-xs md:text-sm">
                      Get expert consultation for your automation needs
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <FiX className="text-white text-xl" />
                </button>
              </div>

              {/* Body */}
              <div className="p-5 md:p-8 overflow-y-auto">
                <form
                  className="space-y-5 md:space-y-6"
                  onSubmit={handleSubmit}
                >
                  {/* Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        name: "name",
                        type: "text",
                        label: "Full Name *",
                        placeholder: "Enter your full name",
                      },
                      {
                        name: "email",
                        type: "email",
                        label: "Email Address *",
                        placeholder: "Enter your email",
                      },
                      {
                        name: "phone",
                        type: "tel",
                        label: "Phone Number *",
                        placeholder: "Enter your phone",
                      },
                    ].map((field) => (
                      <div key={field.name} className="space-y-1.5">
                        <label className="text-sm font-medium text-blue-100">
                          {field.label}
                        </label>
                        <input
                          name={field.name}
                          type={field.type}
                          placeholder={field.placeholder}
                          onChange={handleChange}
                          required
                          className="w-full px-3 py-2.5 border border-white/20 rounded-lg bg-white/10 text-white placeholder-blue-200 focus:ring-2 focus:ring-white focus:border-transparent"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Industry & File */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-blue-100">
                        Selected Industry
                      </label>
                      <div className="relative">
                        <input
                          className="w-full px-3 py-2.5 border border-white/20 rounded-lg bg-white/10 text-white"
                          value={selectedIndustry || "No industry selected"}
                          readOnly
                        />
                        <FiCheck className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-300" />
                      </div>
                    </div>
                    {/* Upload File */}
                    {/* Upload File */}
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-white">
                        Upload File (Optional)
                      </label>
                      <label
                        htmlFor="file-upload"
                        className="w-full px-3 py-2.5 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 transition-colors cursor-pointer flex items-center justify-center gap-2 text-white hover:text-blue-600"
                      >
                        <FiUpload className="text-lg" />
                        Choose file
                      </label>
                      <input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                      />

                      {formData.file && (
                        <div className="flex items-center justify-between text-sm text-white  border border-gray-200 rounded-lg px-3 py-2 mt-1">
                          <span className="truncate">
                            Selected File: {formData.file.name}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({ ...prev, file: null }))
                            }
                            className="ml-3  text-red-600 hover:text-red-500 transition-colors"
                            title="Remove file"
                          >
                            <FiX />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-blue-100">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      placeholder="Tell us about your automation requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-3 py-2.5 border border-white/20 rounded-lg bg-white/10 text-white placeholder-blue-200 focus:ring-2 focus:ring-white resize-none"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="flex-1 px-5 py-2.5 border border-white/30 text-white rounded-lg hover:bg-white/10"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 px-5 py-2.5 bg-white text-blue-800 rounded-lg hover:bg-blue-100 disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-blue-400 border-t-blue-800 rounded-full animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <FiSend className="text-lg" />
                          Submit Inquiry
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default IndustriesWeServe;
