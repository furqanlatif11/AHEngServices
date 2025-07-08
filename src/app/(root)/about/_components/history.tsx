'use client';

import React from "react";
import { motion } from "framer-motion"; // Import framer motion

const History: React.FC = () => {
  return (
    <section className="customWidth mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-10">
        {/* Title Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }} // Start with 0 opacity and slide from the left
          whileInView={{ opacity: 1, x: 0 }} // Fade in and slide to position
          transition={{ duration: 0.8 }} // Transition duration
          className="text-center md:text-left"
        >
          <h2 className="sectionHeading font-bold text-primaryDark border-l-2 border-l-primaryBlue pl-2">
            Our History
          </h2>
        </motion.div>

        {/* Text Column */}
        <motion.div
          initial={{ opacity: 0, y: 50 }} // Start with 0 opacity and slide from the bottom
          whileInView={{ opacity: 1, y: 0 }} // Fade in and slide to position
          transition={{ duration: 0.8 }} // Transition duration
          className="space-y-4 text-gray-700"
        >
          <p>
            Our journey began with a vision to innovate and excel in our field. Over the years, we have grown, adapted, and achieved remarkable milestones. Our dedication to quality and customer satisfaction has been the cornerstone of our success, shaping the path forward.
          </p>
          <p>
            <strong>🏆 25+ Years of Experience</strong> - We have been delivering excellence for over two decades, ensuring top-notch solutions.
          </p>
          <p>
            <strong>👨‍💼 Expert Technical Team</strong> - Our highly skilled professionals bring innovation and expertise to every project.
          </p>
          <p>
            <strong>📈 1000+ Completed Projects</strong> - We have successfully executed a vast number of projects, meeting and exceeding client expectations.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default History;
