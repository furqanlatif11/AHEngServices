import React from "react";
import "./services.scss";

import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faUser,
  faCog,
  faSearch,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

library.add(faUser, faCog, faSearch, faCheckCircle);

const Services: React.FC = () => {
  return (
    <section className="mainSection customWidth pt-20">
      <img src="assets/images/services.png" alt="Services Img" className="servImg"/>
      <div className="mainDiv mt-20">
        <h1 className="sectionHeading text-center">What We Offer</h1>

        <div className="grid lg:grid-cols-2 sm:grid-cols-1 md:grid-cols-1 gap-4 mt-10 text-justify">
          <div>
            <img src="assets/images/servicesImg.svg" alt="Service Img" className="w-3/4" />
          </div>
          <div>
            <p className="paragraph">
              We pride ourselves on our extensive experience and expertise in
              all aspects of industrial work. We specialize in all aspects of
              industrial operations, staying ahead of the competition with our
              understanding of the latest technologies. Our expertise guarantees
              successful projects and a safe working environment.
            </p>
            <ul className="mt-7 text-base">
              <li className="flex">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  size="lg"
                  className="pt-1"
                  style={{ color: "#007bff" }}
                />
                <p className="ml-2 paragraph">Installing and Commisioning of</p>
              </li>
              <ol className="ml-10 list-inside list-disc mt-3">
                <li className="text-gray-500 paragraph">Field Instruments</li>
                <li className="text-gray-500 paragraph">PLC & HMI</li>
                <li className="text-gray-500 paragraph">Inverter</li>
                <li className="text-gray-500 paragraph">AC Servo Drives</li>
                <li className="text-gray-500 paragraph">SCADA Systems</li>
              </ol>
              <li className="flex mt-4 paragraph">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  size="lg"
                  className="pt-1"
                  style={{ color: "#007bff" }}
                />
                <p className="ml-2 paragraph">Automation Solution</p>
              </li>
              <li className="flex mt-4 paragraph">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  size="lg"
                  className="pt-1"
                  style={{ color: "#007bff" }}
                />
                <p className="ml-2 paragraph">Techincal Services</p>
              </li>
              <li className="flex mt-4 paragraph">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  size="lg"
                  className="pt-1"
                  style={{ color: "#007bff" }}
                />
                <p className="ml-2 paragraph ">TroubleShooting</p>
              </li>
              <li className="flex mt-4 paragraph">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  size="lg"
                  className="pt-1"
                  style={{ color: "#007bff" }}
                />
                <p className="ml-2 paragraph">Calibration</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
