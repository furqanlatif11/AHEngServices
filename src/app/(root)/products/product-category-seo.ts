import { buildSeoMetadata } from "@/lib/seo";

const PRODUCT_CATEGORY_SEO: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  controllers: {
    title: "Industrial Controllers Supplier in Pakistan",
    description:
      "Browse industrial controllers for process monitoring and automation systems. Contact A.H. Engineering Services for product information and quotations.",
    keywords: ["industrial controllers Pakistan", "automation controllers", "process controllers"],
  },
  "flow-meters": {
    title: "Industrial Flow Meters Supplier in Pakistan",
    description:
      "Find industrial flow meters for process measurement and monitoring applications. Request technical guidance and a quotation from A.H. Engineering Services.",
    keywords: ["industrial flow meters Pakistan", "process flow measurement", "flow meter supplier"],
  },
  gauges: {
    title: "Industrial Pressure and Temperature Gauges in Pakistan",
    description:
      "Browse pressure, temperature, vacuum, and compound gauges for industrial applications in Pakistan. Contact us for product selection and quotations.",
    keywords: ["industrial gauges Pakistan", "pressure gauges", "temperature gauges"],
  },
  "indicators-&-controllers": {
    title: "Industrial Indicators and Controllers in Pakistan",
    description:
      "Explore industrial indicators and controllers for PLC, SCADA, and process automation systems. Request product details and a quotation.",
    keywords: ["industrial indicators Pakistan", "industrial controllers", "process indicators"],
  },
 
  "level-sensors": {
    title: "Industrial Level Sensors and Transmitters in Pakistan",
    description:
      "Explore industrial level sensors for tank and process monitoring. Contact A.H. Engineering Services for application guidance and quotations.",
    keywords: ["industrial level sensors Pakistan", "level transmitters", "tank level measurement"],
  },
  positioners: {
    title: "Industrial Valve Positioners in Pakistan",
    description:
      "Browse valve positioners for reliable control valve operation in industrial processes. Request product information and a quotation.",
    keywords: ["industrial valve positioners Pakistan", "control valve accessories", "valve positioner supplier"],
  },
 
  "rtds-&-thermocouples": {
    title: "Industrial RTDs and Thermocouples in Pakistan",
    description:
      "Explore RTDs and thermocouples for industrial temperature measurement. Request product details and a quotation from A.H. Engineering Services.",
    keywords: ["RTD Pakistan", "industrial thermocouples", "temperature sensors"],
  },
 
  
  
  transmitters: {
    title: "Industrial Pressure and Process Transmitters in Pakistan",
    description:
      "Explore industrial transmitters for pressure and process measurement. Contact A.H. Engineering Services for application guidance and quotations.",
    keywords: ["industrial transmitters Pakistan", "pressure transmitters", "process instrumentation"],
  },
  valves: {
    title: "Industrial Control and Isolation Valves in Pakistan",
    description:
      "Browse control and isolation valves for industrial process applications. Request technical guidance and a quotation from A.H. Engineering Services.",
    keywords: ["industrial valves Pakistan", "control valves", "isolation valves"],
  },
};

export const PRODUCT_CATEGORY_SLUGS = Object.keys(PRODUCT_CATEGORY_SEO);

export function getProductCategoryMetadata(slug: string) {
  const category = PRODUCT_CATEGORY_SEO[slug];
  if (!category) {
    throw new Error(`Missing product category SEO metadata for "${slug}"`);
  }

  return buildSeoMetadata({
    ...category,
    path: `/products/${slug}`,
  });
}
