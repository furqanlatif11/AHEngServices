import React from "react";
import {
  Power,
  Settings,
  RadioTower,
  RefreshCw,
} from "lucide-react";

const logicFlow = [
  {
    icon: <Power className="text-primary w-5 h-5" />,
    title: "Input Sensors",
    description: "PLC reads signals from field devices like switches, sensors, and encoders.",
  },
  {
    icon: <Settings className="text-primary w-5 h-5" />,
    title: "Logic Execution",
    description: "Executes programmed instructions (Ladder Logic / Structured Text) in cycles.",
  },
  {
    icon: <RadioTower className="text-primary w-5 h-5" />,
    title: "Output Control",
    description: "Activates actuators, relays, or valves based on logic outcomes.",
  },
  {
    icon: <RefreshCw className="text-primary w-5 h-5" />,
    title: "Feedback Loop",
    description: "Continuously monitors and adjusts operations based on updated inputs.",
  },
];

const PLCProgrammingSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="customWidth mx-auto px-4 grid md:grid-cols-2 gap-16">
        {/* Visual Logic Flow */}
        <div className="relative">
          <div className="absolute top-0 left-2 h-full w-0.5 bg-gray-300" />
          <div className="space-y-10 pl-8 relative z-10">
            {logicFlow.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="bg-white border-2 border-primary p-2 rounded-full shadow-md">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 className="sectionHeading font-bold text-primaryBlue mb-4 leading-snug">
            PLC Programming Mastery
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            At the heart of every smart industrial system lies a robust PLC. Our team programs PLCs to bring precision, automation, and fail-safe logic to your processes—making your factory smarter and more reliable.
          </p>
         <div className="rounded-lg overflow-hidden bg-[#1e1e1e] text-sm font-mono shadow-md">
  {/* Editor Top Bar */}
  <div className="flex items-center justify-start space-x-2 px-4 py-2 bg-[#2d2d2d] text-gray-400">
    <span className="w-3 h-3 rounded-full bg-red-500"></span>
    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
    <span className="w-3 h-3 rounded-full bg-green-500"></span>
    <span className="ml-4 text-xs text-gray-300">plc_logic.lad</span>
  </div>

  {/* Code Content */}
  <pre className="px-6 py-4 text-gray-100">
    <code>
      <span className="text-gray-500">// Sample PLC logic pseudo-code</span>
      {"\n"}
      <span className="text-purple-400">IF</span>{" "}
      <span className="text-green-400">sensor_input</span>{" "}
      <span className="text-purple-400">==</span>{" "}
      <span className="text-blue-400">TRUE</span>{" "}
      <span className="text-purple-400">THEN</span>
      {"\n"}
      &nbsp;&nbsp;<span className="text-yellow-300">activate_motor</span>()
      {"\n"}
      <span className="text-purple-400">ELSE</span>
      {"\n"}
      &nbsp;&nbsp;<span className="text-yellow-300">deactivate_motor</span>()
      {"\n"}
      <span className="text-purple-400">END IF</span>
    </code>
  </pre>
</div>

        </div>
      </div>
    </section>
  );
};

export default PLCProgrammingSection;
