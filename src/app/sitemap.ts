import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.ahengineeringservices.com";
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/installation`,
      lastModified,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/services/commissioning`,
      lastModified,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/services/plc-programming`,
      lastModified,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/products`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products/gauges`,
      lastModified,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products/transmitters`,
      lastModified,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products/valves`,
      lastModified,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products/positioners`,
      lastModified,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/rtds-thermocouples`,
      lastModified,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/flow-meters`,
      lastModified,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/indicators-controllers`,
      lastModified,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      priority: 0.5,
    },
  ];
}
