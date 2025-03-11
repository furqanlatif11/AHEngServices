import { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.scss$/,
      use: ["style-loader", "css-loader", "sass-loader"], // ✅ Ensure correct loaders
    });

    return config;
  },
};

export default nextConfig;
