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
    title: "Advanced Process Control System",
    slug: "advanced-process-control-system",
    shortDescription:
      "Implementation of a state-of-the-art process control system for a major petrochemical facility",
    fullDescription:
      "A comprehensive process control solution designed for optimal operational efficiency and safety in a large-scale petrochemical operation.",
    industry: "petrochemical",
    client: "PetroTech Industries",
    duration: "8 months",
    location: "Dubai, UAE",
    challenge:
      "The client needed to modernize their aging control systems while maintaining 99.9% uptime and ensuring seamless integration with existing infrastructure.",
    solution:
      "We implemented a distributed control system with advanced instrumentation, real-time monitoring, and predictive analytics using cutting-edge automation technology.",
    results: [
      "40% improvement in process efficiency",
      "99.95% system uptime achieved",
      "$2.5M annual cost savings",
      "Reduced response time by 70%",
    ],
    technologies: [
      "DCS",
      "SCADA",
      "Transmitters",
      "Flow Meters",
      "Pressure Gauges",
    ],
    images: [
      {
        id: "1-1",
        url: "/assets/images/projects/project-1-1.jpg",
        alt: "Control Room Setup",
        caption: "Advanced Control Room Interface",
      },
      {
        id: "1-2",
        url: "/assets/images/projects/project-1-2.jpg",
        alt: "Installation Site",
        caption: "Installation and Integration",
      },
    ],
    galleryImages: [
      {
        id: "1-g1",
        url: "/assets/projects_images/projectImage1.jpeg",
        alt: "Equipment Installation",
      },
      {
        id: "1-g2",
        url: "/assets/images/projects/project-1-gallery-2.jpg",
        alt: "Testing Phase",
      },
      {
        id: "1-g3",
        url: "/assets/images/projects/project-1-gallery-3.jpg",
        alt: "Final Setup",
      },
      {
        id: "1-g4",
        url: "/assets/images/projects/project-1-gallery-4.jpg",
        alt: "Control Interface",
      },
    ],
    tags: [
      { id: "t1", name: "Automation" },
      { id: "t2", name: "Control Systems" },
      { id: "t3", name: "Integration" },
    ],
    featured: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "Oil & Gas Production Optimization",
    slug: "oil-gas-production-optimization",
    shortDescription:
      "Complete optimization of production monitoring and control systems for offshore platforms",
    fullDescription:
      "A comprehensive project involving installation and optimization of measurement and control systems across multiple offshore oil production platforms.",
    industry: "oil-gas",
    client: "Gulf Energy Corporation",
    duration: "12 months",
    location: "Persian Gulf",
    challenge:
      "Managing multiple offshore platforms with varying equipment types and implementing unified monitoring across all locations while ensuring safety standards.",
    solution:
      "Deployed integrated transmitters and smart instrumentation with centralized monitoring, remote diagnostics, and automated alert systems.",
    results: [
      "30% increase in production capacity",
      "85% reduction in manual monitoring",
      "$4M annual savings",
      "Zero safety incidents",
    ],
    technologies: [
      "Smart Transmitters",
      "RTDs",
      "Pressure Transmitters",
      "Flow Measurement",
    ],
    images: [
      {
        id: "2-1",
        url: "/assets/images/projects/project-2-1.jpg",
        alt: "Offshore Platform",
      },
      {
        id: "2-2",
        url: "/assets/images/projects/project-2-2.jpg",
        alt: "Equipment Installation",
      },
    ],
    galleryImages: [
      {
        id: "2-g1",
        url: "/assets/images/projects/project-2-gallery-1.jpg",
        alt: "Platform Overview",
      },
      {
        id: "2-g2",
        url: "/assets/images/projects/project-2-gallery-2.jpg",
        alt: "Sensor Installation",
      },
      {
        id: "2-g3",
        url: "/assets/images/projects/project-2-gallery-3.jpg",
        alt: "Testing Operations",
      },
      {
        id: "2-g4",
        url: "/assets/images/projects/project-2-gallery-4.jpg",
        alt: "Completion",
      },
    ],
    tags: [
      { id: "t4", name: "Offshore" },
      { id: "t5", name: "Optimization" },
      { id: "t6", name: "Monitoring" },
    ],
    featured: true,
    createdAt: "2024-02-20",
  },
  {
    id: "3",
    title: "Water Treatment Plant Automation",
    slug: "water-treatment-plant-automation",
    shortDescription:
      "Complete automation and control system implementation for a municipal water treatment facility",
    fullDescription:
      "Modernized water treatment operations with advanced sensors, flow control, and quality monitoring systems.",
    industry: "water-treatment",
    client: "City Water Authority",
    duration: "6 months",
    location: "Karachi, Pakistan",
    challenge:
      "Ensuring consistent water quality while optimizing chemical dosing and maintaining regulatory compliance.",
    solution:
      "Installed comprehensive sensing network with automated proportional control valves and real-time quality monitoring.",
    results: [
      "99.8% uptime achieved",
      "45% reduction in chemical waste",
      "$1.2M saved annually",
      "Zero non-compliance issues",
    ],
    technologies: [
      "Flow Meters",
      "Proportional Valves",
      "pH Sensors",
      "Transmitters",
    ],
    images: [
      {
        id: "3-1",
        url: "/assets/images/projects/project-3-1.jpg",
        alt: "Treatment Plant",
      },
      {
        id: "3-2",
        url: "/assets/images/projects/project-3-2.jpg",
        alt: "Control Panel",
      },
    ],
    galleryImages: [
      {
        id: "3-g1",
        url: "/assets/images/projects/project-3-gallery-1.jpg",
        alt: "Plant Overview",
      },
      {
        id: "3-g2",
        url: "/assets/images/projects/project-3-gallery-2.jpg",
        alt: "Sensor Installation",
      },
      {
        id: "3-g3",
        url: "/assets/images/projects/project-3-gallery-3.jpg",
        alt: "Control Room",
      },
    ],
    tags: [
      { id: "t7", name: "Water Treatment" },
      { id: "t8", name: "Quality Control" },
    ],
    featured: true,
    createdAt: "2024-03-10",
  },
  {
    id: "4",
    title: "Pharmaceutical Manufacturing Excellence",
    slug: "pharmaceutical-manufacturing-excellence",
    shortDescription:
      "GMP-compliant process instrumentation and control for pharmaceutical manufacturing",
    fullDescription:
      "Implementation of FDA and PIC/S GMP-compliant instrumentation and control systems for a pharmaceutical manufacturing facility.",
    industry: "pharmaceutical",
    client: "PharmaTech Solutions",
    duration: "10 months",
    location: "Lahore, Pakistan",
    challenge:
      "Meeting strict GMP requirements while ensuring precise temperature and humidity control across multiple production lines.",
    solution:
      "Deployed calibrated transmitters with data logging, automated alerts, and comprehensive batch recording systems.",
    results: [
      "Full GMP compliance achieved",
      "Zero batch rejections due to control issues",
      "25% efficiency improvement",
      "Successful FDA inspection",
    ],
    technologies: [
      "Temperature Transmitters",
      "Humidity Sensors",
      "Data Loggers",
      "RTDs",
    ],
    images: [
      {
        id: "4-1",
        url: "/assets/images/projects/project-4-1.jpg",
        alt: "Manufacturing Line",
      },
      {
        id: "4-2",
        url: "/assets/images/projects/project-4-2.jpg",
        alt: "Quality Control",
      },
    ],
    galleryImages: [
      {
        id: "4-g1",
        url: "/assets/images/projects/project-4-gallery-1.jpg",
        alt: "Production Area",
      },
      {
        id: "4-g2",
        url: "/assets/images/projects/project-4-gallery-2.jpg",
        alt: "Equipment Setup",
      },
      {
        id: "4-g3",
        url: "/assets/images/projects/project-4-gallery-3.jpg",
        alt: "Sensor Calibration",
      },
    ],
    tags: [
      { id: "t9", name: "Pharmaceutical" },
      { id: "t10", name: "GMP Compliant" },
    ],
    featured: false,
    createdAt: "2024-04-05",
  },
    {
  id: "5",
  title: "Petroleum Tank Level Automation System in Pakistan",
  slug: "petroleum-tank-level-automation-pakistan",
  shortDescription:
    "Advanced radar-based petroleum tank level automation and monitoring system implemented at an oil depot in Pakistan.",
  fullDescription:
    "Complete automation solution for petroleum storage tanks including high-accuracy radar level transmitters, PLC integration, and real-time monitoring system. This project eliminated manual dip measurements and improved tank level accuracy, safety, and inventory management for a petroleum depot in Pakistan.",
  industry: "Petroleum & Oil Storage",
  client: "Enertech Petroleum Depot",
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
        url: "/assets/projects_images/projectImage1.png",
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
  {
    id: "6",
    title: "Food & Beverage Production Control",
    slug: "food-beverage-production-control",
    shortDescription:
      "Integrated process control system for a beverage manufacturing facility with multiple production lines",
    fullDescription:
      "Complete instrumentation and control solution ensuring consistent product quality and maximizing production efficiency.",
    industry: "food-beverage",
    client: "Beverage Masters Inc",
    duration: "7 months",
    location: "Islamabad, Pakistan",
    challenge:
      "Maintaining strict quality parameters across multiple production lines while scaling production capacity.",
    solution:
      "Implemented automated proportional control with real-time quality monitoring and recipe management systems.",
    results: [
      "15% production increase",
      "Zero quality rejections",
      "$900K annual savings",
      "Reduced product waste by 60%",
    ],
    technologies: ["Proportional Valves", "Flow Meters", "Level Sensors"],
    images: [
      {
        id: "6-1",
        url: "/assets/images/projects/project-6-1.jpg",
        alt: "Production Line",
      },
      {
        id: "6-2",
        url: "/assets/images/projects/project-6-2.jpg",
        alt: "Control System",
      },
    ],
    galleryImages: [
      {
        id: "6-g1",
        url: "/assets/images/projects/project-6-gallery-1.jpg",
        alt: "Production Area",
      },
      {
        id: "6-g2",
        url: "/assets/images/projects/project-6-gallery-2.jpg",
        alt: "Equipment",
      },
      {
        id: "6-g3",
        url: "/assets/images/projects/project-6-gallery-3.jpg",
        alt: "Quality Control",
      },
    ],
    tags: [
      { id: "t13", name: "Food & Beverage" },
      { id: "t14", name: "Production Control" },
    ],
    featured: false,
    createdAt: "2024-06-18",
  },
];
