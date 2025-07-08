"use client";

import React, { useState } from "react";
import { FaSmile, FaCheckCircle, FaHandshake, FaUsers } from "react-icons/fa";
import { motion } from "framer-motion"; // Import Framer Motion
import Image from "next/image";
import toast from "react-hot-toast";

const stats = [
  {
    id: 1,
    icon: <FaSmile className="text-blue-600 text-4xl" />,
    value: "99.9%",
    label: "Client Satisfaction Rate",
  },
  {
    id: 2,
    icon: <FaCheckCircle className="text-green-600 text-4xl" />,
    value: "10,000+",
    label: "Orders Completed",
  },
  {
    id: 3,
    icon: <FaHandshake className="text-orange-600 text-4xl" />,
    value: "1,500+",
    label: "Free Consultations Provided",
  },
  {
    id: 4,
    icon: <FaUsers className="text-purple-600 text-4xl" />,
    value: "50+",
    label: "Active Engineers",
  },
];


const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  // const [responseMessage, setResponseMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formDataToSend = new FormData();
    formDataToSend.append("formType", "home");
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("contact", formData.contact);
    formDataToSend.append("message", formData.message);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        toast.success("Your message has been sent successfully!");
      } else {
        toast.error("There was an error sending your message.");
      }
    } catch (error) {
      // Handle network errors or unexpected issues
      console.error("Error sending message:", error); // Log the error
      toast.error("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="customWidth mx-auto p-6 md:p-0 ">
      <div className="grid grid-cols-1 md:grid-cols-2 mb-10 items-stretch mt-20">
        {/* Left Side - Full Height Image with Overlay Stats */}
        <motion.div
          className="relative w-full h-full"
          initial={{ scale: 0.5 }} // Start with a zoomed-in effect
          whileInView={{ scale: 1 }} // Zoom out to the normal size when in view
          transition={{ duration: 1.2 }} // Duration for the zoom-out effect
        >
          <Image
            src="/assets/images/contact-form.svg"
            alt="Contact Us"
            className="w-full h-full object-cover rounded-lg shadow-lg"
            width={500}
            height={500}
          />

          {/* Stats Cards - Positioned Over Image */}
          <div className="hidden md:block absolute top-6 -left-16 space-y-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                className="flex items-center backdrop-blur-md bg-white/70 p-4 rounded-lg shadow-md w-64"
                initial={{ opacity: 0 }} // Start with hidden cards
                whileInView={{ opacity: 1 }} // Fade in when in view
                transition={{
                  duration: 0.6,
                  delay: 0.2 * index, // Delay the appearance of each card
                }}
              >
                <div className="mr-4">{stat.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold text-primaryDark">
                    {stat.value}
                  </h3>
                  <p className="text-primaryDark">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <div className="flex flex-col justify-center p-8 bg-white rounded-lg shadow-lg h-full">
          <h2 className="sectionHeading font-bold mb-6 text-primaryDark">
            Get in Touch
          </h2>
          <form className="space-y-4" onSubmit={handleSubmit} action="/api/contact" method="POST">
            <input type="hidden" name="formType" value="home" />
            <div>
              <label className="block text-gray-700 font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Contact</label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your phone number"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your message"
                rows={4}
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </form>
          {/* {responseMessage && (
            <div className="mt-4 text-center text-green-500 bg-green-100 p-2 rounded-md ">
              <p>{responseMessage}</p>
            </div>
          )} */}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
