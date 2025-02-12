import { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.css$/,
      use: ["css-loader"], // ❌ Remove "style-loader"
    });
    return config;
  },
};

export default nextConfig;
