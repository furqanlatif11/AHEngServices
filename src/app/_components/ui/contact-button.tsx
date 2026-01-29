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
  label = "Talk to an Engineer",
  dark = false,
  className = "",
}) => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/contact")}
      className={`
        relative inline-flex items-center gap-2 px-7 py-3
        rounded-full font-medium max-sm:text-sm tracking-wide
        transition-all duration-300 ease-out
        border
        ${
          dark
            ? "bg-transparent text-white border-white/50 hover:bg-white/10"
            : "bg-white text-gray-900 border-gray-300 hover:bg-gray-900 hover:text-white hover:border-gray-900"
        }
        ${className}
      `}
    >
      <span className="relative z-10">{label}</span>

      <FiArrowUpRight
        className={`
          text-base transition-transform duration-300
          group-hover:translate-x-0.5 group-hover:-translate-y-0.5
        `}
      />

      {/* Hover underline accent */}
      <span
        className={`
          absolute bottom-1 left-1/2 h-px w-0
          transition-all duration-300
          ${dark ? "bg-white/70" : "bg-white"}
          group-hover:w-2/3 group-hover:left-1/6
        `}
      />
    </button>
  );
};

export default ContactButton;
