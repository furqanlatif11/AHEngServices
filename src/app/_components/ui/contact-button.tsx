"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";

interface ContactButtonProps {
  label?: string;
  dark?: boolean;
  className?: string;
}

const ContactButton: React.FC<ContactButtonProps> = ({
  label = "Contact Us",
  dark = false,
  className = "",
}) => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/contact")}
      className={`
        relative inline-flex items-center justify-center px-8 py-3 
        rounded-full font-semibold group overflow-hidden
        transition-all duration-500 text-base sm:text-lg
        ${dark
          ? "text-white border border-white/40 bg-white/10 hover:bg-white/20 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          : "text-black border border-black/20 bg-gradient-to-r from-gray-100 to-white hover:from-black hover:to-gray-900 hover:text-white shadow-[0_0_20px_rgba(0,0,0,0.05)]"}
        ${className}
      `}
    >
      {/* Animated Background Glow */}
      <span
        className={`
          absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 
          blur-xl rounded-full
          ${dark
            ? "bg-gradient-to-r from-blue-400/40 via-purple-400/40 to-pink-400/40"
            : "bg-gradient-to-r from-blue-600/30 via-purple-600/30 to-pink-600/30"}
        `}
      />

      {/* Button Label */}
      <span className="relative z-10 flex items-center gap-2">
        {label}
        <FiArrowUpRight
          className={`
            text-lg transition-transform duration-300
            ${dark ? "text-white" : "text-current"}
            group-hover:translate-x-1 group-hover:-translate-y-1
          `}
        />
      </span>

      {/* Subtle top-right shine */}
      <span
        className="
          absolute top-0 right-0 w-16 h-16 bg-white/30 rounded-full 
          blur-2xl opacity-0 group-hover:opacity-40 transition-all duration-700 
          translate-x-10 -translate-y-10 group-hover:translate-x-4 group-hover:-translate-y-4
        "
      ></span>
    </button>
  );
};

export default ContactButton;
