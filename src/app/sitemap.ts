import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.ahengineeringservices.com";
  const lastModified = new Date();

  const pages: Array<{
    path: string;
    priority?: number;
    changeFrequency?: "weekly" | "monthly" | "always" | "hourly" | "daily" | "yearly" | "never";
  }> = [
    // Main pages
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" },
    { path: "/products", priority: 0.95, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
    
    // Service detail pages
    { path: "/service/installation", priority: 0.7, changeFrequency: "monthly" },
    { path: "/service/commissioning", priority: 0.7, changeFrequency: "monthly" },
    { path: "/service/plc-programming", priority: 0.7, changeFrequency: "monthly" },
    
    // Product categories
    { path: "/products/gauges", priority: 0.8, changeFrequency: "weekly" },
    { path: "/products/transmitters", priority: 0.8, changeFrequency: "weekly" },
    { path: "/products/valves", priority: 0.8, changeFrequency: "weekly" },
    { path: "/products/positioners", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/rtds-thermocouples", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/flow-meters", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/indicators-controllers", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/rtds", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/pressure-switches", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/temperature-sensors", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/level-sensors", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/signal-converters", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/control-valves", priority: 0.8, changeFrequency: "weekly" },
    { path: "/products/indicators", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/controllers", priority: 0.75, changeFrequency: "monthly" },
  ];

  return pages.map(({ path, changeFrequency, priority }) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${baseUrl}${path}`,
      lastModified,
      ...(changeFrequency && { changeFrequency }),
      ...(priority !== undefined && { priority }),
    };
    return entry;
  });
}
