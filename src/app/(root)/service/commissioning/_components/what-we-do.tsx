// components/WhatWeDoCommissioning.tsx

import { Wrench, Eye, Settings, ShieldCheck } from 'lucide-react';

const commissioningSteps = [
  {
    icon: <Eye className="text-primary w-6 h-6" />,
    title: 'System Inspection',
    description: 'We perform detailed inspections to verify system integrity and readiness before commissioning.',
  },
  {
    icon: <Settings className="text-primary w-6 h-6" />,
    title: 'Configuration & Setup',
    description: 'Accurate configuration and calibration tailored to your process and control needs.',
  },
  {
    icon: <Wrench className="text-primary w-6 h-6" />,
    title: 'Testing & Simulation',
    description: 'Full-scale operational tests to ensure safe and efficient system performance.',
  },
  {
    icon: <ShieldCheck className="text-primary w-6 h-6" />,
    title: 'Safety & Handover',
    description: 'Final safety checks and comprehensive documentation before handover to operations.',
  },
];

export default function WhatWeDoCommissioning() {
  return (
    <section className="bg-muted py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="sectionHeading font-bold tracking-tight text-primaryBlue">
            Commissioning Services
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            A structured approach to bring your systems online – professionally, safely, and efficiently.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {commissioningSteps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 border border-border hover:shadow-xl transition"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-primary/10 rounded-full mb-4">
                {step.icon}
              </div>
              <h4 className="font-semibold text-lg text-primaryBlue">{step.title}</h4>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
