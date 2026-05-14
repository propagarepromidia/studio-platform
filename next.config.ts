import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "*.supabase.co" },
      { hostname: "images.unsplash.com" },
      { hostname: "avatars.githubusercontent.com" },
      { hostname: "studio.propagarepromidia.com.br" },
      { hostname: "propagarepromidia.com.br" },
      { hostname: "cdn.gamma.app" },
      { hostname: "imgproxy.gamma.app" },
    ],
  },
  experimental: {
    serverActions: { allowedOrigins: ["localhost:3000"] },
  },
};

export default nextConfig;
