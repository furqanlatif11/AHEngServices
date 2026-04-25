import { motion } from "framer-motion";

// Type for the list of industries
interface IndustriesProps {
  industries: string[];
  imageUrl: string;
}

const Industries: React.FC<IndustriesProps> = ({ industries, imageUrl }) => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto flex flex-col lg:flex-row items-center space-y-8 lg:space-y-0">
        {/* Left Side: Industries List */}
        <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
          <motion.h2
            className="text-3xl font-bold text-gray-900"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Industries We Serve
          </motion.h2>

          <motion.ul
            className="space-y-4 text-lg text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            {industries.map((industry, index) => (
              <motion.li
                key={index}
                className="hover:text-blue-500 transform transition duration-300"
                whileHover={{ scale: 1.05 }}
              >
                {industry}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Right Side: Image */}
        <div className="w-full lg:w-1/2">
          <motion.img
            src={imageUrl} 
            alt="Industries"
            className="w-full h-auto rounded-lg shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
          />
        </div>
      </div>
    </section>
  );
};

export default Industries;  // Default export here
