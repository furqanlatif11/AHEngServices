"use client";

import React from "react";
import { motion } from "framer-motion";

const ContactForm = () => {
  return (
    <section className="pb-20 px-6 ">
      <motion.div
        className=" rounded-3xl p-10 max-w-4xl mb-20 mx-auto border border-gray-300 "
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-10 ">
          <h2 className="sectionHeading font-bold text-gray-800 mb-4">
            Send Us a Message
          </h2>
          <p className="text-gray-500 text-lg">
            Have a question or want to work with us? Drop us a message below.
          </p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input type="hidden" name="formType" value="contact" />

          {/* Full Name */}
          <div className="relative">
            <input
              type="text"
              id="name"
              required
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-transparent"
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
              required
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-transparent"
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
              id="phone"
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-transparent"
              placeholder="Phone Number"
            />
            <label
              htmlFor="phone"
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
              required
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-transparent"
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
              rows={5}
              required
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-transparent"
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
            <label htmlFor="file" className="block text-gray-600 text-sm mb-2">
              Upload File (optional)
            </label>
            <input
              type="file"
              id="file"
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold  file:text-primaryBlue file:bg-white hover:file:bg-blue-100"
              placeholder="Attach file related to your query"
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-primaryBlue text-white font-semibold py-3 rounded-xl hover:opacity-90 transition duration-300"
            >
              Send Message
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default ContactForm;
