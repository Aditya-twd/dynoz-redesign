/** @type {import('next').NextConfig} */
const nextConfig = {
  // allow dev assets/HMR to load through tunnel domains (cloudflare, ngrok)
  allowedDevOrigins: ["*.trycloudflare.com", "*.ngrok-free.app", "*.ngrok.app"],
};

export default nextConfig;
