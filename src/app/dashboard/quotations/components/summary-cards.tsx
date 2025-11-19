"use client";

import Link from "next/link";
import { FileText, ClipboardList } from "lucide-react";
import { Quotation } from "@/types/quotation";

interface QuotationSummaryCardsProps {
  quotations: Quotation[];
}

export default function QuotationSummaryCards({ quotations }: QuotationSummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">

      {/* Create New */}
      <CreativeCard
        title="Create New"
        subtitle="Start a fresh quotation"
        icon={<FileText className="w-8 h-8" />}
        mainColor="bg-blue-600"
        accentColor="bg-blue-400"
        link="/dashboard/quotations/create-quotation"
        linkText="Create +"
        tilt={true}
      />

      {/* Manage Quotations */}
      <CreativeCard
        title="Manage Quotations"
        subtitle="View, edit or delete"
        icon={<ClipboardList className="w-8 h-8" />}
        mainColor="bg-gray-900"
        accentColor="bg-gray-700"
        link="/dashboard/quotations/all-quotations"
        linkText="Manage"
        tilt={false}
      />

      {/* Total Quotations */}
      <CreativeCard
        title="Total Quotations"
        subtitle="All saved quotations"
        icon={<ClipboardList className="w-8 h-8" />}
        mainColor="bg-green-600"
        accentColor="bg-emerald-400"
        link=""
        linkText={quotations.length.toString()}
        tilt={true}
        isNumber={true}
      />

    </div>
  );
}

interface CreativeCardProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  mainColor: string;
  accentColor: string;
  link: string;
  linkText: string;
  tilt?: boolean;
  isNumber?: boolean;
}

function CreativeCard({
  title,
  subtitle,
  icon,
  mainColor,
  accentColor,
  link,
  linkText,
  tilt = false,
  isNumber = false,
}: CreativeCardProps) {
  return (
    <div
      className={`relative p-6 rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-3xl 
      ${mainColor} text-white ${tilt ? "rotate-[1deg] hover:rotate-0" : ""}`}
    >
      {/* Accent Diagonal Panel */}
      <div className={`absolute top-0 right-0 w-1/2 h-full ${accentColor} -skew-x-12 opacity-20`} />

      {/* Decorative floating elements */}
      <div className="absolute -top-4 -left-4 w-6 h-6 bg-white/20 rounded-full animate-pulse"></div>
      <div className="absolute bottom-2 right-6 w-3 h-3 bg-white/30 rounded-full"></div>

      <div className="flex items-center gap-4 relative z-10">
        <div className="p-4 rounded-xl bg-white/20">{icon}</div>
        <div>
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-sm text-white/80">{subtitle}</p>
        </div>
      </div>

      <div className="mt-6 relative z-10">
        {isNumber ? (
          <p className="text-5xl font-extrabold">{linkText}</p>
        ) : (
          <Link
            href={link}
            className="inline-block px-4 py-2 rounded-xl bg-white text-gray-900 font-semibold hover:bg-white/90 transition"
          >
            {linkText}
          </Link>
        )}
      </div>
    </div>
  );
}
