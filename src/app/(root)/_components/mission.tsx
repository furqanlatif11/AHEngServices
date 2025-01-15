import React from "react";
import "./mission.scss";

const Mission: React.FC = () => {
  return (
    <section className="mainSection customWidth  mt-20">
      <img src="/assets/images/pngegg.png" alt="" className="commaImg" />
      <div className="mainDiv mt-20">
      <h1 className="sectionHeading text-center">Mission Statement</h1>
      <p className="mt-6 paragraph">
        "Our mission is to provide innovative and efficient automation solutions
        that improve productivity, reduce costs, and increase safety for our
        clients in the industrial sector. We strive to be a trusted partner for
        our customers by delivering high-quality products and services that meet
        their specific needs. We are committed to staying at the forefront of
        technology, continuously improving our offerings and processes, and
        providing exceptional customer service."
      </p>
      </div>
    </section>
  );
};
export default Mission;
