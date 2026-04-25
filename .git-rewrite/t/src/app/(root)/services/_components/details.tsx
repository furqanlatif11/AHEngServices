"use client";
import * as React from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const Details: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 }); // ✅ Use `once` instead of `triggerOnce`

  return (
    <section ref={ref} className="py-2 ">
      {/* Image and Text Section */}
      <div className="customWidth mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-12">
          {/* Left Side - Text Content */}
          <div>
            <motion.h3
              className="text-3xl sm:text-4xl font-semibold mb-4"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              Our Expertise in Action
            </motion.h3>
            <motion.p
              className="paragraph mb-6 text-justify"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
            >
              At A.H. Engineering Services, we take pride in offering innovative
              and highly customized automation solutions designed to meet the
              unique needs of various industries, including manufacturing,
              aerospace, energy, pharmaceuticals, and many more. With extensive
              experience and a commitment to excellence, we tackle the most
              complex challenges in each sector, from improving production
              efficiency to streamlining supply chain management. Our solutions
              are crafted to boost operational productivity, reduce downtime,
              and enhance workplace safety through the seamless integration of
              cutting-edge technologies like AI, IoT, and robotics. We
              understand the critical nature of regulatory compliance, and we
              ensure that each project is executed with precision, adhering to
              industry standards. Whether it&rsquo;s optimizing industrial processes,
              automating workflows, or providing end-to-end system integration,
              our team of experts is dedicated to delivering reliable,
              sustainable, and future-proof solutions that empower businesses to
              thrive in an ever-evolving market.
            </motion.p>
          </div>

          {/* Right Side - Overlapping Images */}
          <motion.div
            className="relative w-full h-[350px] md:h-[450px] flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="relative w-full h-full">
              <Image
                src="/assets/images/servicesImages.webp"
                alt="Industrial Automation"
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Details;
