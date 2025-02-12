import React from "react";

const History: React.FC = () => {
  return (
    <section className="customWidth mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-10">
        {/* Title Column */}
        <div className="text-center md:text-left">
          <h2 className="sectionHeading font-bold text-gray-800 border-l-2 border-l-primaryBlue pl-2">Our History</h2>
        </div>
        {/* Text Column */}
        <div className="space-y-4 text-gray-700">
            <p>
              Our journey began with a vision to innovate and excel in our
              field. Over the years, we have grown, adapted, and achieved
              remarkable milestones. Our dedication to quality and customer
              satisfaction has been the cornerstone of our success, shaping the
              path forward.
            </p>
            <p>
              <strong>🏆 25+ Years of Experience</strong> - We have been
              delivering excellence for over two decades, ensuring top-notch
              solutions.
            </p>
            <p>
              <strong>👨‍💼 Expert Technical Team</strong> - Our highly skilled
              professionals bring innovation and expertise to every project.
            </p>
            <p>
              <strong>📈 1000+ Completed Projects</strong> - We have successfully
              executed a vast number of projects, meeting and exceeding client
              expectations.
            </p>
          </div>
      </div>
    </section>
  );
};

export default History;
