"use client";
import React from "react";
import { motion } from "framer-motion";
import "./mission.scss";

const Mission: React.FC = () => {
  return (
    <section className="mainSection bg-secondaryBlue  px-6 lg:px-0 py-20">
      <div className="customWidth">
        <div className="mainDiv ">
        <motion.h1
          className="sectionHeading text-center"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          MISSION STATEMENT
        </motion.h1>
        <motion.p
          className="mt-6 paragraph text-center"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Our mission is to provide innovative and efficient automation
          solutions that improve productivity, reduce costs, and increase safety
          for our clients in the industrial sector. We strive to be a trusted
          partner for our customers by delivering high-quality products and
          services that meet their specific needs. We are committed to staying
          at the forefront of technology, continuously improving our offerings
          and processes, and providing exceptional customer service.
        </motion.p>
      </div>
      </div>
    </section>
  );
};

export default Mission;
