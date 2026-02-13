import { Project } from "@/types/projects";

export const INDUSTRIES = [
  { id: "oil-gas", label: "Oil & Gas" },
  { id: "petrochemical", label: "Petrochemical" },
  { id: "power", label: "Power Generation" },
  { id: "water-treatment", label: "Water Treatment" },
  { id: "food-beverage", label: "Food & Beverage" },
  { id: "pharmaceutical", label: "Pharmaceutical" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "other", label: "Other" },
];

export const PROJECTS: Project[] = [

    {
  id: "1",
  title: "Petroleum Tank Level Automation System in Pakistan",
  slug: "petroleum-tank-level-automation-pakistan",
  shortDescription:
    "Advanced radar-based petroleum tank level automation and monitoring system implemented at an oil depot in Pakistan.",
  fullDescription:
    "Complete automation solution for petroleum storage tanks including high-accuracy radar level transmitters, PLC integration, and real-time monitoring system. This project eliminated manual dip measurements and improved tank level accuracy, safety, and inventory management for a petroleum depot in Pakistan.",
  industry: "Petroleum & Oil Storage",
  client: "ECHO Petroleum Depot",
  duration: "24 Days",
  location: "Chakri, Pakistan",
  challenge:
    "The client was manually measuring petroleum tank levels using traditional dip methods, resulting in inaccurate readings, delayed reporting, safety risks, and inefficient inventory management.",
  solution:
    "Designed and deployed a fully automated tank level monitoring system using non-contact radar level transmitters integrated with PLC and live monitoring dashboard. The system provides real-time level measurement, automated data logging, high-accuracy calibration, and centralized supervision for improved operational control.",
  keyImplementation: [
    "Installation of high-precision Radar Level Transmitters",
    "PLC-based control and automation system",
    "SCADA / HMI live monitoring dashboard",
    "Real-time tank inventory tracking",
    "Automated alarm and overflow protection system",
    "Historical data logging and reporting",
    "Remote monitoring capability"
  ],
  results: [
    "Achieved 99.5% tank level measurement accuracy",
    "100% elimination of manual dip measurement",
    "Reduced human error by over 90%",
    "Improved inventory management and reporting",
    "Enhanced operational safety and compliance",
    "Real-time monitoring across all storage tanks"
  ],
  technologies: [
    "Radar Level Transmitters",
    "PLC Automation System",
    "SCADA Monitoring",
    "Industrial Sensors",
    "Control Panels"
  ],
  tags: [
    { id: "t11", name: "Tank Automation Pakistan" },
    { id: "t12", name: "Petroleum Storage Monitoring" },
    { id: "t13", name: "Radar Level Transmitter" },
    { id: "t14", name: "PLC SCADA Integration" },
    { id: "t15", name: "Oil Depot Automation" }
  ],
    images: [
      {
        id: "5-1",
        url: "/assets/projects_images/projectImage1.webp",
        alt: "Site Overview & Challenges Analysis",
      },
      {
        id: "5-2",
        url: "/assets/projects_images/petro_stats_img.jpeg",
        alt: "Control and Live Monitoring",
      },
       {
        id: "5-3",
        url: "/assets/projects_images/petro_tanks_image.jpeg",
        alt: "Tanks Live Status Monitoring",
      },
       {
        id: "5-4",
        url: "/assets/projects_images/petro_pipe_cuting.jpeg",
        alt: "Pipe Cutting and Installation",
      },
       {
        id: "5-5",
        url: "/assets/projects_images/petro_instrument.png",
        alt: "Radar Instrumentation Setup",
      },
       {
        id: "5-6",
        url: "/assets/projects_images/petro_team_on_work.jpeg",
        alt: "Team on Work",
      },
      
    ],
    galleryImages: [
      {
        id: "5-g1",
        url: "/assets/project_images/petro_stats_img.jpeg",
        alt: "Facility Overview",
      },
      {
        id: "5-g2",
        url: "/assets/images/projects/project-5-gallery-2.jpg",
        alt: "Turbine Installation",
      },
      {
        id: "5-g3",
        url: "/assets/images/projects/project-5-gallery-3.jpg",
        alt: "Control System",
      },
    ],
    
    featured: true,
    createdAt: "2024-05-12",
  },

];
