import * as React from "react";
import "./footer.scss";

import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <section className="bg-black">
      <footer className="customWidth">
        <div className="mx-autopx-4  sm:px-6 ">
          <div className="sm:flex sm:items-center sm:justify-between">
            <div className="text-teal-600 relative">
              <img src="/assets/images/logo.svg" alt="AHE Logo" width="250px" />
            </div>
            <div className="mt-8 flex justify-start gap-6 sm:mt-0 sm:justify-end">
              <div className="flex justify-end">
                <h1
                  className="text-white text-4xl font-bold"
                  style={{ width: "55%", lineHeight: "60px" }}
                >
                  Driving Efficiency Through Automation Solutions
                </h1>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-gray-100 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:pt-16">
            <div>
              <h1 className="font-bold text-gray-400 text-3xl ">
                Get In Touch
              </h1>
              <div className="mt-6">
                <img
                  src="/assets/images/pakistan-flag-icon.svg"
                  alt="Pak Flag"
                  width="60px"
                />
                <h1 className="text-white text-2xl mt-6">Lahore, Pakistan</h1>
                <p className="text-white mt-2">
                  Suit#2, 2nd Floor, Liaqat Plaza, Liaqat Chowk, Sabzazar,
                  Lahore
                </p>
              </div>
            </div>

            <div>
              <h1 className="font-bold text-gray-400 text-3xl ">Quick Links</h1>

              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-white transition hover:opacity-75 text-xl"
                  >
                    {" "}
                    About Us{" "}
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white transition hover:opacity-75 text-xl"
                  >
                    {" "}
                    Meet the Team{" "}
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white transition hover:opacity-75 text-xl"
                  >
                    {" "}
                    Services{" "}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white transition hover:opacity-75 text-xl"
                  >
                    {" "}
                    FAQs{" "}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h1 className="font-bold text-gray-400 text-3xl ">Products</h1>

              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-white transition hover:opacity-75 text-xl"
                  >
                    {" "}
                    Flow Instruments{" "}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white transition hover:opacity-75 text-xl"
                  >
                    {" "}
                    Level Instruments{" "}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white transition hover:opacity-75 text-xl"
                  >
                    {" "}
                    Pressure Instruments{" "}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white transition hover:opacity-75 text-xl"
                  >
                    {" "}
                    Temperature Instruments{" "}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h1 className="font-bold text-gray-400 text-3xl ">Contact Us</h1>

              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <a
                    href="03218438377"
                    className="text-white text-xl transition hover:opacity-75"
                  >
                    {" "}
                    <FontAwesomeIcon icon={faPhone} className="mr-2" /> +92
                    321-8438377{" "}
                  </a>
                </li>

                <li>
                  <a
                    href="03218468477"
                    className="text-white text-xl transition hover:opacity-75"
                  >
                    {" "}
                    <FontAwesomeIcon icon={faPhone} className="mr-2" /> +92
                    321-8468477{" "}
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:sales@ahengineeringservices.com"
                    className="text-white transition hover:opacity-75 text-xl "
                  >
                    {" "}
                    <FontAwesomeIcon icon={faEnvelope} className="mr-2" />{" "}
                    sales@ahengineeringservices.com
                  </a>
                </li>

                <li>
                  <a
                    href="mailto:ah_engineeringservices.com"
                    className="text-white transition hover:opacity-75 text-xl"
                  >
                    {" "}
                    <FontAwesomeIcon icon={faEnvelope} className="mr-2" />{" "}
                    ah_engineeringservices.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex lg:justify-between sm:justify-center pt-6">
            <div>
              <p className="text-xl text-blue-500  ">
                &copy; {currentYear}. AH Engineering Services. All rights
                reserved.
              </p>
            </div>
            <div>
                <a href="" className="text-gray-400 text-xl transition hover:opacity-75">Privacy Policy</a>
                <a href="" className="text-gray-400 text-xl transition hover:opacity-75"> | Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Footer;
