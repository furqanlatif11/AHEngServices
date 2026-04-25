// components/CustomQuoteCard.tsx

"use client";
import React from "react";
import { PlusCircle } from "lucide-react";

interface CustomQuoteCardProps {
  onClick: () => void;
  title?: string;
  subtitle?: string;
}

const CustomQuoteCard: React.FC<CustomQuoteCardProps> = ({
  onClick,
  title = "Didn't find what you're looking for?",
  subtitle = "Share your custom requirements with us.",
}) => {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition"
    >
      <PlusCircle size={48} className="text-primaryBlue mb-4" />
      <p className="text-lg font-semibold text-gray-700">{title}</p>
      <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
};

export default CustomQuoteCard;
