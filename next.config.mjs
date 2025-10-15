/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "portfolio.primaeri.com",
        pathname: "**",
      },
    ],
  },
//     reactStrictMode: true,
//   compiler: {
//     removeConsole: process.env.NODE_ENV === "production",
//   },
};

export default nextConfig;
