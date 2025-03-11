import { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.scss$/,
      use: ["sass-loader"], // ✅ Add SCSS support
    });

    return config;
  },
};

export default nextConfig;
