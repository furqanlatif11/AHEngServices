import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",

  images: {
    domains: ["images.unsplash.com"],
  },

  async redirects() {
    return [
      // ✅ Force non-www → www
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "ahengineeringservices.com",
          },
        ],
        destination: "https://www.ahengineeringservices.com/:path*",
        permanent: true,
      },

      // Existing HTML redirects
      {
        source: "/aboutus.html",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/products.html",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/allproducts.html",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/products/rtds-thermocouples",
        destination: "/products/rtds-&-thermocouples",
        permanent: true,
      },
      {
        source: "/products/indicators-controllers",
        destination: "/products/indicators-&-controllers",
        permanent: true,
      },
      {
        source: "/services.html",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/team.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/contactus.html",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;