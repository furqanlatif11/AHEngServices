import React from "react";
import "./technologies.scss";

const technologies = [
  { name: "Siemens", logo: "/assets/images/siemens.svg" },
  { name: "Yokogawa", logo: "/assets/images/yokogaw.svg" },
  { name: "Honeywell", logo: "/assets/images/honeywell.svg" },
  { name: "Emerson", logo: "/assets/images/emerson.svg" },
  { name: "ABB", logo: "/assets/images/abb.svg" },
  { name: "WIKA", logo: "/assets/images/wika.svg" },
  { name: "YTC", logo: "/assets/images/ytc.svg" },
];

const TechnologiesMarquee: React.FC = () => {
  return (
    <section className="py-10 ">
        <div className="text-center">
  <h2 className="sectionHeading font-bold text-gray-800">Technologies We Use</h2>
  <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
    We leverage cutting-edge technologies to deliver innovative solutions and drive operational excellence.
  </p>
</div>

      <div className="marquee-container pt-12 ">
        <div className="marquee">
          {technologies.map((tech, index) => (
            <div key={index} className="marquee-item">
              <img src={tech.logo} alt={tech.name} className="h-16 w-auto" />
            </div>
          ))}
          {/* Duplicate the list for a seamless loop */}
          {technologies.map((tech, index) => (
            <div key={`copy-${index}`} className="marquee-item">
              <img src={tech.logo} alt={tech.name} className="h-16 w-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologiesMarquee;
