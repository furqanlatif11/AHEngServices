"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import React from "react";

export default function ProfileActionButton() {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:border-gray-500 transition-colors duration-200"
      aria-label="View Profile"
    >
      <ArrowUpRight className="w-5 h-5 text-gray-600 hover:text-gray-800 transition-colors duration-200" />
    </motion.button>
  );
}
