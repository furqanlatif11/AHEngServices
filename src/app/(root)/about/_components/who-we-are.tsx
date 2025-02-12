import React from "react";

const WhoWeAre: React.FC = () => {
  return (
    <section className="customWidth mx-auto px-4 py-12">
      <div className=" py-10">
        {/* Title Column */}
        <div className="text-center md:text-left mb-10">
          <h2 className="sectionHeading font-bold text-gray-800 border-l-2 border-l-primaryBlue pl-2">
            Who We Are
          </h2>
        </div>
        {/* Text Column */}
        <div className="space-y-4 text-gray-700">
          <p>
            AH Engineering Services is a leading name in industrial automation,
            instrumentation, and digital transformation. With nearly 30 years of
            experience, we have been at the forefront of delivering cutting-edge
            engineering solutions to industries worldwide, particularly in the
            oil & gas, power, and manufacturing sectors.
          </p>
          <p>
            What sets us apart is our deep expertise in automation, control
            systems, and electrical solutions, along with our ability to
            seamlessly integrate equipment from all major OEMs. Our commitment
            to innovation, reliability, and technical excellence enables us to
            tackle the most complex challenges, providing tailored solutions
            that optimize efficiency, safety, and productivity.
          </p>
          <p>
            As industries evolve in the Industry 4.0 era, we are driving the
            shift towards smart automation and digitalization.  Moving beyond conventional project-based services, we are
            fostering long-term partnerships with our clients and technology
            providers to co-create cost-effective, scalable, and future-ready
            solutions.
          </p>
          <p>
            At AH Engineering Services, we don’t just deliver solutions—we build
            trust, innovation, and success for the industries of tomorrow. 🚀
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
