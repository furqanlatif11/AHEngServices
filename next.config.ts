import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com'],
  },
  async redirects() {
    return [
      {
        source: '/aboutus.html',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/products.html',
        destination: '/products',
        permanent: true,
      },
       {
        source: '/allproducts.html',
        destination: '/products',
        permanent: true,
      },
       {
        source: '/services.html',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/team.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/contactus.html',
        destination: '/contact',
        permanent: true,
      },
      // Add more redirects as needed
    ];
  },
};

export default nextConfig;
