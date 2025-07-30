"use client";

import React from "react";
import {
  Settings,
  ClipboardList,
  ShieldCheck,
  GraduationCap,
  LifeBuoy,
} from "lucide-react";

interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: ProcessStep[] = [
  {
    id: 1,
    title: "Pre-Commissioning Assessment",
    description:
      "We conduct a detailed site inspection to evaluate equipment readiness, documentation, and installation accuracy.",
    icon: <ClipboardList className="w-6 h-6 text-white" />,
  },
  {
    id: 2,
    title: "System Integration & Configuration",
    description:
      "We integrate PLCs, SCADA, IoT devices, and automation components to ensure seamless operation.",
    icon: <Settings className="w-6 h-6 text-white" />,
  },
  {
    id: 3,
    title: "Functional & Safety Testing",
    description:
      "We run extensive tests, simulate real-world scenarios, and validate system reliability under different load conditions.",
    icon: <ShieldCheck className="w-6 h-6 text-white" />,
  },
  {
    id: 4,
    title: "Operator Training & Handover",
    description:
      "We provide on-site training for your team, ensuring they understand how to operate and maintain the system.",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
  },
  {
    id: 5,
    title: "Ongoing Support & Optimization",
    description:
      "After commissioning, we offer continuous monitoring, troubleshooting, and performance improvements.",
    icon: <LifeBuoy className="w-6 h-6 text-white" />,
  },
];

const CommissioningProcess: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-primaryDark mb-16">
          Our Commissioning Process
        </h2>

        <ol className="relative border-l-4 border-primaryDark">
          {steps.map((step, i) => (
            <li key={step.id} className="mb-14 ml-6">
              <div className="absolute -left-4 flex items-center justify-center w-10 h-10 bg-primaryDark rounded-full shadow-lg ring-4 ring-white">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-primaryDark">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-gray-700">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default CommissioningProcess;
