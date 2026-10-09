import {
  CircuitBoard,
  ClipboardCheck,
  Gauge,
  LayoutPanelTop,
  LifeBuoy,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { buildSeoMetadata } from "@/lib/seo";

export type ServicePageContent = {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  description: string;
  overview: string;
  scope: string[];
  process: { title: string; description: string }[];
  applications: string[];
  faqs: { question: string; answer: string }[];
  icon: LucideIcon;
  keywords: string[];
};

export const SERVICE_PAGES: Record<string, ServicePageContent> = {
  installation: {
    slug: "installation",
    title: "System Installation",
    eyebrow: "Industrial installation",
    headline: "Install systems with the process in mind.",
    description:
      "Plan and install industrial control and instrumentation systems around your site conditions, project scope, and operating requirements.",
    overview:
      "A reliable installation starts with understanding the existing plant, installation boundaries, and required interfaces. Work is planned with your team so equipment, wiring, and control components are installed in a coordinated and verifiable way.",
    scope: [
      "PLC, HMI, and SCADA hardware installation",
      "Field instrument mounting, wiring, and termination",
      "Control panel installation and system interconnections",
      "Cable routing, identification, and installation checks",
    ],
    process: [
      {
        title: "Define scope",
        description:
          "Review requirements, drawings, site access, interfaces, and execution constraints.",
      },
      {
        title: "Plan the work",
        description:
          "Agree installation sequence, materials, coordination, and verification points.",
      },
      {
        title: "Install and connect",
        description:
          "Install the defined equipment and complete wiring and system connections.",
      },
      {
        title: "Check and hand over",
        description:
          "Review completed work against the agreed scope and record outstanding items.",
      },
    ],
    applications: [
      "New automation projects",
      "Plant expansions and equipment additions",
      "Control system replacements",
      "Field instrumentation upgrades",
    ],
    faqs: [
      {
        question: "What information is needed to plan an installation?",
        answer:
          "Useful starting information includes the project scope, site location, available drawings, equipment list, operating constraints, and planned schedule. The final requirements are confirmed with your team.",
      },
      {
        question: "Can installation work be coordinated with an existing plant?",
        answer:
          "Yes. Site access, interfaces, operating conditions, and any required outage windows should be reviewed during planning so the work can be coordinated with plant operations.",
      },
      {
        question: "Does installation include commissioning?",
        answer:
          "Installation and commissioning are related but distinct scopes. Testing and startup activities can be planned as a separate commissioning scope based on the project requirements.",
      },
    ],
    icon: Wrench,
    keywords: [
      "industrial system installation Pakistan",
      "instrumentation installation services",
      "PLC and SCADA installation",
      "industrial control panel installation",
    ],
  },
  commissioning: {
    slug: "commissioning",
    title: "Commissioning & Startup",
    eyebrow: "Commissioning and startup",
    headline: "Verify the system before it enters service.",
    description:
      "Structured checks and startup support for automation and instrumentation systems, coordinated with project requirements and plant operations.",
    overview:
      "Commissioning helps confirm that installed equipment, signals, control logic, and operator interfaces behave as intended. The commissioning scope is agreed before testing, with results and open items made visible to the project team.",
    scope: [
      "Pre-start inspection and readiness reviews",
      "Instrument loop and input/output checks",
      "Interlock, alarm, and sequence verification",
      "Startup coordination, issue tracking, and handover support",
    ],
    process: [
      {
        title: "Review readiness",
        description:
          "Check available drawings, installation status, test requirements, and startup dependencies.",
      },
      {
        title: "Verify signals",
        description:
          "Trace and test agreed field signals, I/O points, and instrument responses.",
      },
      {
        title: "Test control behavior",
        description:
          "Review agreed sequences, alarms, and interlocks with the responsible project team.",
      },
      {
        title: "Record and hand over",
        description:
          "Document test outcomes, open actions, and operating handover information.",
      },
    ],
    applications: [
      "Newly installed control systems",
      "Plant and production line upgrades",
      "Instrument and control replacements",
      "Pre-start verification and troubleshooting",
    ],
    faqs: [
      {
        question: "What is included in commissioning?",
        answer:
          "The scope can include readiness reviews, agreed loop and I/O checks, verification of control behavior, issue tracking, and handover support. The exact test list is project-specific.",
      },
      {
        question: "Can commissioning be performed on an existing system?",
        answer:
          "Yes. Commissioning or re-commissioning can support system changes, replacements, and upgrades. Existing drawings, access, and operating constraints should be reviewed first.",
      },
      {
        question: "Do you provide commissioning records?",
        answer:
          "Records and handover documentation can be agreed as part of the project scope, including test results and a list of items requiring follow-up.",
      },
    ],
    icon: ClipboardCheck,
    keywords: [
      "industrial commissioning Pakistan",
      "PLC SCADA commissioning",
      "instrument loop checking",
      "automation startup services",
    ],
  },
  "plc-programming": {
    slug: "plc-programming",
    title: "PLC & SCADA Systems",
    eyebrow: "Industrial control systems",
    headline: "Control logic designed around your process.",
    description:
      "PLC, HMI, and SCADA programming and integration shaped by the process sequence, operator needs, and existing plant interfaces.",
    overview:
      "Control software should reflect how a process is intended to operate and how people interact with it. We work from the available requirements and system context to develop, modify, or troubleshoot control solutions with a clear scope and validation plan.",
    scope: [
      "PLC logic development and modification",
      "HMI screens, alarms, and operator interaction",
      "SCADA monitoring and system integration",
      "Control logic troubleshooting and upgrade support",
    ],
    process: [
      {
        title: "Understand the process",
        description:
          "Review control narratives, I/O information, existing code, and operator requirements.",
      },
      {
        title: "Define the solution",
        description:
          "Agree logic changes, interfaces, alarms, and validation requirements before implementation.",
      },
      {
        title: "Implement and review",
        description:
          "Develop or update the control solution and review it against the agreed scope.",
      },
      {
        title: "Test and support",
        description:
          "Support verification, issue resolution, and handover in coordination with site requirements.",
      },
    ],
    applications: [
      "New PLC and HMI control projects",
      "SCADA monitoring and integration",
      "Existing logic changes and system upgrades",
      "Control faults and operational improvements",
    ],
    faqs: [
      {
        question: "Can you work with an existing PLC program?",
        answer:
          "Existing program changes are assessed using the available source files, documentation, hardware information, and required behavior. The change scope and validation approach are agreed before work begins.",
      },
      {
        question: "Do PLC projects include HMI or SCADA work?",
        answer:
          "HMI and SCADA development or modification can be included when it is part of the agreed project scope and system interfaces are understood.",
      },
      {
        question: "What should I share for a programming inquiry?",
        answer:
          "Share the process description, current system details, relevant drawings or program documentation, requested changes, and any site or commissioning constraints.",
      },
    ],
    icon: CircuitBoard,
    keywords: [
      "PLC programming services Pakistan",
      "industrial SCADA systems",
      "HMI programming and integration",
      "PLC troubleshooting and upgrades",
    ],
  },
  "panel-design": {
    slug: "panel-design",
    title: "Panel Design & Fabrication",
    eyebrow: "Industrial control panels",
    headline: "Control panels planned for maintainable operation.",
    description:
      "Panel design and fabrication services based on the control requirements, selected components, installation environment, and project specifications.",
    overview:
      "A control panel brings electrical and automation components together in a usable, organized assembly. The design should account for equipment, wiring, identification, site conditions, and how the panel will be installed and maintained.",
    scope: [
      "Control panel layouts and component arrangement",
      "Component selection against project requirements",
      "Panel wiring, terminal arrangement, and identification",
      "Assembly checks and project documentation",
    ],
    process: [
      {
        title: "Collect requirements",
        description:
          "Review load, I/O, control, environmental, enclosure, and interface requirements.",
      },
      {
        title: "Develop the layout",
        description:
          "Plan component placement, wiring routes, terminals, and panel interfaces.",
      },
      {
        title: "Build and inspect",
        description:
          "Assemble and wire the panel against the agreed drawings and scope.",
      },
      {
        title: "Prepare for integration",
        description:
          "Check identification and connections, then coordinate delivery and site integration needs.",
      },
    ],
    applications: [
      "PLC and automation control panels",
      "Equipment and machine control",
      "Panel replacement and modernization",
      "Plant expansion and additional I/O",
    ],
    faqs: [
      {
        question: "What details are required for a panel quotation?",
        answer:
          "Share the control requirements, I/O list, electrical drawings if available, supply details, enclosure environment, installation location, and any project specifications.",
      },
      {
        question: "Can a panel be designed around an existing system?",
        answer:
          "Yes. Existing drawings, installed equipment, interfaces, available space, and operational constraints need to be reviewed to establish a suitable scope.",
      },
      {
        question: "Are testing and documentation included?",
        answer:
          "Panel checks and documentation can be defined in the project scope. Required inspection records and drawing formats should be agreed before fabrication.",
      },
    ],
    icon: LayoutPanelTop,
    keywords: [
      "industrial control panel design Pakistan",
      "control panel fabrication",
      "PLC control panels",
      "automation panel wiring and assembly",
    ],
  },
  maintenance: {
    slug: "maintenance",
    title: "Maintenance & Support",
    eyebrow: "Plant maintenance support",
    headline: "Practical support for installed control systems.",
    description:
      "Maintenance and technical support for instrumentation and automation systems, informed by site conditions, system documentation, and operational priorities.",
    overview:
      "Maintenance needs vary with equipment, process criticality, and plant procedures. Support can focus on investigating reported issues, inspecting defined assets, planning corrective work, or reviewing upgrade options with the operations and maintenance team.",
    scope: [
      "Instrumentation and control system troubleshooting",
      "Inspection and maintenance planning support",
      "Fault investigation and corrective action recommendations",
      "System modification and upgrade support",
    ],
    process: [
      {
        title: "Understand the issue",
        description:
          "Gather symptoms, affected equipment, operating context, and any immediate site constraints.",
      },
      {
        title: "Review the system",
        description:
          "Use available drawings, records, and equipment information to frame the investigation.",
      },
      {
        title: "Assess and recommend",
        description:
          "Discuss findings, potential corrective actions, and any further checks needed.",
      },
      {
        title: "Plan follow-up",
        description:
          "Agree next actions, required resources, and documentation with your team.",
      },
    ],
    applications: [
      "Instrumentation and control faults",
      "Routine plant maintenance planning",
      "Obsolete or underperforming control equipment",
      "Operational changes requiring system updates",
    ],
    faqs: [
      {
        question: "What information helps with a troubleshooting request?",
        answer:
          "Provide the equipment or system involved, symptoms and timing, recent changes, relevant alarms, and available drawings or maintenance records.",
      },
      {
        question: "Can you support planned maintenance as well as faults?",
        answer:
          "Support can be scoped for planned reviews, defined maintenance activities, troubleshooting, and upgrade planning depending on the equipment and site requirements.",
      },
      {
        question: "Is remote support available?",
        answer:
          "Remote assistance depends on the system, available documentation, connectivity, and your site's access and cybersecurity policies. These requirements should be reviewed before any remote work.",
      },
    ],
    icon: LifeBuoy,
    keywords: [
      "industrial automation maintenance Pakistan",
      "instrumentation troubleshooting",
      "PLC maintenance and support",
      "industrial control system upgrades",
    ],
  },
  "instruments-and-systems": {
    slug: "instruments-and-systems",
    title: "Instruments & Systems",
    eyebrow: "Instrumentation and product solutions",
    headline: "Select instruments for the application—not just the catalogue.",
    description:
      "Instrumentation and control product sourcing guided by process conditions, measurement requirements, connections, and system compatibility.",
    overview:
      "Choosing an instrument starts with the measurement task and operating conditions. We help review requirements and identify relevant product options across industrial measurement and control categories, subject to availability and final technical confirmation.",
    scope: [
      "Pressure, level, flow, and temperature instruments",
      "Control valves, positioners, and related accessories",
      "Indicators, controllers, and signal converters",
      "Application and specification review for product inquiries",
    ],
    process: [
      {
        title: "Describe the application",
        description:
          "Share what is being measured or controlled and the process conditions.",
      },
      {
        title: "Review specifications",
        description:
          "Confirm range, materials, connections, signal, environment, and system interfaces.",
      },
      {
        title: "Identify options",
        description:
          "Review suitable product configurations and availability against the confirmed requirements.",
      },
      {
        title: "Confirm before supply",
        description:
          "Validate the selected specification, commercial details, and delivery expectations before order confirmation.",
      },
    ],
    applications: [
      "Replacement instruments and spares",
      "New process measurement points",
      "Control valve and positioner selection",
      "Panel and control system integration",
    ],
    faqs: [
      {
        question: "What information should I provide for instrument selection?",
        answer:
          "Include the measurement or control purpose, process range and conditions, wetted materials if known, connection details, output signal, supply requirements, and installation environment.",
      },
      {
        question: "Can you help identify a replacement for an installed instrument?",
        answer:
          "Yes. A model number, nameplate photo, datasheet, or existing specification can help identify the required range, connections, output, and application constraints.",
      },
      {
        question: "Where can I browse product categories?",
        answer:
          "Visit the product catalogue to explore available categories, then share the application and required specification so the options can be reviewed.",
      },
    ],
    icon: Gauge,
    keywords: [
      "industrial instrumentation supplier Pakistan",
      "process instrumentation selection",
      "industrial transmitters and control valves",
      "instrumentation products Lahore",
    ],
  },
};

export function getServicePage(slug: string): ServicePageContent {
  const service = SERVICE_PAGES[slug];
  if (!service) {
    throw new Error(`Unknown service page: ${slug}`);
  }
  return service;
}

export function getServiceMetadata(slug: string) {
  const service = getServicePage(slug);
  return buildSeoMetadata({
    title: `${service.title} in Pakistan | A. H. Engineering Services`,
    description: service.description,
    path: `/service/${service.slug}`,
    keywords: service.keywords,
  });
}
