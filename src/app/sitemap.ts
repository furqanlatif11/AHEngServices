import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.ahengineeringservices.com/",
      lastModified: new Date().toISOString(),
    },
    {
      url: "https://www.ahengineeringservices.com/products",
      lastModified: new Date().toISOString(),
    },
  ];
}
