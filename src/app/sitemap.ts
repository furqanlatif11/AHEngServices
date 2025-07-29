import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.ahengineeringservices.com";
  const lastModified = new Date().toISOString();

  return [
    { url: `${baseUrl}/`, lastModified },
    { url: `${baseUrl}/about`, lastModified },
    { url: `${baseUrl}/services`, lastModified },
    { url: `${baseUrl}/services/installation`, lastModified },
    { url: `${baseUrl}/services/commissioning`, lastModified },
    { url: `${baseUrl}/services/plc-programming`, lastModified },
    { url: `${baseUrl}/products`, lastModified },
    { url: `${baseUrl}/products/transmitters`, lastModified },
    { url: `${baseUrl}/products/valves`, lastModified },
    { url: `${baseUrl}/products/gauges`, lastModified },
    { url: `${baseUrl}/products/positioners`, lastModified },
    { url: `${baseUrl}/products/rtds-&-thermocouples`, lastModified },
    { url: `${baseUrl}/products/flow-meters`, lastModified },
    { url: `${baseUrl}/products/indicators-&-controllers`, lastModified },
    { url: `${baseUrl}/contact`, lastModified },
  ];
}
