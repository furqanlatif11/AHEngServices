"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import toast from 'react-hot-toast';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    subject: "",
    message: "",
    file: null as File | null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  // const [responseMessage, setResponseMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData((prev) => ({
        ...prev,
        file: e.target.files![0],
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formDataToSend = new FormData();
    formDataToSend.append("formType", "contact");
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("contact", formData.contact);
    formDataToSend.append("subject", formData.subject);
    formDataToSend.append("message", formData.message);
    if (formData.file) {
      formDataToSend.append("file", formData.file);
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        toast.success('Your message has been sent successfully!');
        setFormData({
          name: "",
          email: "",
          contact: "",
          subject: "",
          message: "",
          file: null,
        });
      } else {
        toast.error("There was an error sending your message.");
      }
    } catch (error) {
      // Handle network errors or other unexpected errors
      console.error("Error sending message:", error); // Log the error
      toast.error("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 px-6">
      <motion.div
        className="rounded-3xl p-10 max-w-4xl mb-20 mx-auto border border-primaryBlue"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-10">
          <h2 className="sectionHeading font-bold text-primaryDark mb-4">
            Send Us a Message
          </h2>
          <p className="text-gray-500 text-lg">
            Have a question or want to work with us? Drop us a message below.
          </p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit} action="/api/contact" method="POST" encType="multipart/form-data">
        <input type="hidden" name="formType" value="contact" />
          {/* Full Name */}
          <div className="relative">
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-primaryBlue focus:border-transparent placeholder-transparent"
              placeholder="Full Name *"
            />
            <label
              htmlFor="name"
              className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-gray-500"
            >
              Full Name<span className="text-red-500 ml-1">*</span>
            </label>
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-primaryBlue focus:border-transparent placeholder-transparent"
              placeholder="Email Address *"
            />
            <label
              htmlFor="email"
              className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-gray-500"
            >
              Email Address<span className="text-red-500 ml-1">*</span>
            </label>
          </div>

          {/* Phone */}
          <div className="relative">
            <input
              type="tel"
              id="contact"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-primaryBlue focus:border-transparent placeholder-transparent"
              placeholder="Phone Number"
            />
            <label
              htmlFor="contact"
              className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-gray-500"
            >
              Phone Number
            </label>
          </div>

          {/* Subject */}
          <div className="relative">
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-primaryBlue focus:border-transparent placeholder-transparent"
              placeholder="Subject *"
            />
            <label
              htmlFor="subject"
              className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-gray-500"
            >
              Subject<span className="text-red-500 ml-1">*</span>
            </label>
          </div>

          {/* Message */}
          <div className="relative md:col-span-2">
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              required
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-primaryBlue focus:border-transparent placeholder-transparent"
              placeholder="Message *"
            ></textarea>
            <label
              htmlFor="message"
              className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-gray-500"
            >
              Your Message<span className="text-red-500 ml-1">*</span>
            </label>
          </div>

          {/* File Upload */}
          <div className="md:col-span-2">
            <label htmlFor="file" className="block text-primaryDark text-sm mb-2">
              Upload File (optional)
            </label>
            <input
              type="file"
              id="file"
              name="file"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:text-primaryBlue file:bg-white hover:file:bg-blue-100"
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-500 to-primaryBlue text-white font-semibold py-3 rounded-xl hover:opacity-90 transition duration-300"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>

        {/* {responseMessage && (
          <div className="text-center text-green-600 font-semibold mt-6">
            {responseMessage}
          </div>
        )} */}
      </motion.div>
    </section>
  );
};

export default ContactForm;
