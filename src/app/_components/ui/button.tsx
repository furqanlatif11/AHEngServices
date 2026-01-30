"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ButtonLinkProps {
  label: string;
  link: string;
  variant?: "solid" | "outline";
  className?: string;
}

export default function ButtonLink({
  label,
  link,
  variant = "solid",
  className = "",
}: ButtonLinkProps) {
  const base =
    "relative flex w-full sm:inline-flex sm:w-auto items-center justify-center gap-2 font-medium px-6 py-3 sm:py-2.5 text-base tracking-wide overflow-hidden transition-all duration-300 rounded-full focus:outline-none";

  const solid = `
    ${base}
    bg-[#004C97] text-white border border-transparent
    hover:bg-gradient-to-r hover:from-[#004C97] hover:to-[#0072CE]
    hover:shadow-[0_0_15px_rgba(0,115,206,0.4)]
    before:absolute before:inset-0 before:bg-gradient-to-r before:from-[#ffffff20] before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity
  `;

  const outline = `
    ${base}
    text-[#0072CE] border-2 border-[#0072CE] bg-transparent
    hover:bg-gradient-to-r hover:from-[#004C97] hover:to-[#0072CE] hover:text-white
    hover:shadow-[0_0_12px_rgba(0,115,206,0.3)]
  `;

  return (
    <Link
      href={link}
      className={`${variant === "solid" ? solid : outline} ${className}`}
    >
      <span>{label}</span>
      <motion.span
        className="hidden sm:inline-flex"
        initial={{ x: 0 }}
        whileHover={{ x: 4 }}
        transition={{ type: "tween", duration: 0.3 }}
      >
        <ArrowRight className="w-5 h-5" />
      </motion.span>
    </Link>
  );
}
