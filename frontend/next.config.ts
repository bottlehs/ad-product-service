import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  webpack: (config, { isServer }) => {
    // Ensure webpack resolves modules from the frontend directory first
    const frontendNodeModules = path.resolve(__dirname, "node_modules");
    
    config.resolve.modules = [
      frontendNodeModules,
      ...(Array.isArray(config.resolve.modules) ? config.resolve.modules : ["node_modules"]),
    ];
    
    // Ensure resolveLoader also looks in frontend directory
    config.resolveLoader = {
      ...config.resolveLoader,
      modules: [
        frontendNodeModules,
        ...(config.resolveLoader?.modules || ["node_modules"]),
      ],
    };
    
    return config;
  },
};

export default nextConfig;
