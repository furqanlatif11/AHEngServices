import React from "react";

const PLCProgrammingSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="customWidth mx-auto px-6">
        {/* Title */}
        <h2 className="sectionHeading text-center font-semibold text-primaryDark mb-6">
          What is PLC Programming?
        </h2>

        {/* Content */}
        <p className=" text-gray-700 mb-6">
          PLC programming is the heart of automation in many industrial sectors.
          A <strong>Programmable Logic Controller (PLC)</strong> is a rugged
          digital computer used for automating electromechanical processes, such
          as control of machinery on factory assembly lines, amusement rides, or
          lighting systems. PLCs are essential for industrial automation,
          providing precise control, monitoring, and operational efficiency.
        </p>

        <p className=" text-gray-700 mb-6">
          PLC programming involves designing and implementing the control logic
          that allows a PLC to interact with machinery and processes. The
          programming is written in a specific language, typically{" "}
          <strong>Ladder Logic</strong> or <strong>Structured Text</strong>, and
          customized to control the functions of an industrial system based on
          inputs and outputs.
        </p>

        {/* Why PLC Programming is Important */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-primaryDark">
            Why is PLC Programming Important?
          </h3>

          <ul className="list-disc pl-6 text-lg text-gray-700 space-y-2 paragraph">
            <li>
              <strong>Reliability:</strong> PLCs provide robust, reliable
              control over industrial processes.
            </li>
            <li>
              <strong>Flexibility:</strong> Custom programming solutions that
              fit your exact needs.
            </li>
            <li>
              <strong>Scalability:</strong> Easily adjustable to meet changing
              production requirements.
            </li>
            <li>
              <strong>Real-Time Control:</strong> PLCs process inputs and
              execute control functions in real-time, ensuring high-speed
              operation.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PLCProgrammingSection;
