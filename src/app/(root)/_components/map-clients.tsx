// "use client";

// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// interface Client {
//   id: number;
//   name: string;
//   city: string;
//   logo: string;
//   x: string; // % position on map
//   y: string;
// }

// const CLIENTS: Client[] = [
//   {
//     id: 1,
//     name: "Etihad Sugar Mills",
//     city: "Rahim Yar Khan",
//     logo: "/assets/images/etihadLogo.png",
//     x: "62%",
//     y: "78%",
//   },
//   {
//     id: 2,
//     name: "Nishat Chunian",
//     city: "Lahore",
//     logo: "/assets/images/nishat-new.png",
//     x: "54%",
//     y: "55%",
//   },
//   {
//     id: 3,
//     name: "RYK Mills Ltd",
//     city: "Rahim Yar Khan",
//     logo: "/assets/images/RYKLogo.png",
//     x: "60%",
//     y: "80%",
//   },
//   {
//     id: 4,
//     name: "Sareena Textiles",
//     city: "Faisalabad",
//     logo: "/assets/images/sareena.png",
//     x: "50%",
//     y: "50%",
//   },
//   {
//     id: 5,
//     name: "Sazgar Engineering Works",
//     city: "Lahore",
//     logo: "/assets/images/Ai-sazgar-logo-min.webp",
//     x: "55%",
//     y: "53%",
//   },
// ];

// const PartnerMap: React.FC = () => {
//   const [hoveredClient, setHoveredClient] = useState<Client | null>(null);

//   return (
//     <section className="relative py-20 overflow-hidden">
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-light text-primaryBlue mb-2">
//           Our Presence Across{" "}
//           <span className="font-semibold text-gray-800">Pakistan</span>
//         </h2>
//         <p className="text-gray-500 text-sm md:text-base">
//           Trusted by leading industries nationwide
//         </p>
//       </div>

//       <div className="relative max-w-4xl mx-auto">
//         {/* Map outline */}
//         <img
//           src="/assets/images/pakistan-outline.png"
//           alt="Pakistan Map"
//           className="w-3/4 opacity-90"
//         />

//         {/* Blinking spots */}
//         {CLIENTS.map((client) => (
//           <motion.div
//             key={client.id}
//             className="absolute cursor-pointer"
//             style={{
//               top: client.y,
//               left: client.x,
//               transform: "translate(-50%, -50%)",
//             }}
//             onMouseEnter={() => setHoveredClient(client)}
//             onMouseLeave={() => setHoveredClient(null)}
//           >
//             {/* Pulse circle */}
//             <motion.div
//               className="relative w-4 h-4"
//               animate={{
//                 scale: [1, 1.3, 1],
//                 opacity: [0.8, 1, 0.8],
//               }}
//               transition={{
//                 duration: 1.5,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//             >
//               <span className="absolute inset-0 bg-primaryBlue rounded-full blur-sm opacity-60"></span>
//               <span className="absolute inset-1 bg-primaryBlue rounded-full"></span>
//             </motion.div>
//           </motion.div>
//         ))}

//         {/* Hover Card */}
//         <AnimatePresence>
//           {hoveredClient && (
//             <motion.div
//               key={hoveredClient.id}
//               initial={{ opacity: 0, scale: 0.9, y: -10 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9, y: -10 }}
//               transition={{ duration: 0.2 }}
//               className="absolute z-20"
//               style={{
//                 top: hoveredClient.y,
//                 left: hoveredClient.x,
//                 transform: "translate(-50%, -120%)",
//               }}
//             >
//               <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100 w-auto text-center flex gap-2">
//                <div className="p-2 bg-gray-100 rounded-md">
//                  <img
//                   src={hoveredClient.logo}
//                   alt={hoveredClient.name}
//                   className="w-16 h-16 mx-auto mb-2 object-contain flex-shrink-0"
//                 />
//                </div>
//                 <div>
//                   <h4 className="text-sm font-semibold text-gray-800">
//                   {hoveredClient.name}
//                 </h4>
//                 <p className="text-xs text-gray-500">{hoveredClient.city}</p>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Decorative floating blur elements */}
//       <div className="absolute -top-10 left-0 w-40 h-40 bg-primaryBlue/10 rounded-full blur-3xl" />
//       <div className="absolute bottom-0 right-10 w-52 h-52 bg-primaryBlue/10 rounded-full blur-3xl" />
//     </section>
//   );
// };

// export default PartnerMap;
