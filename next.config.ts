import type { NextConfig } from "next";

const cloudinaryHostname = process.env.CLOUDINARY_CLOUD_NAME
  ? "res.cloudinary.com"
  : undefined;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: cloudinaryHostname
      ? [
          {
            protocol: "https",
            hostname: cloudinaryHostname,
            pathname: "/**",
          },
        ]
      : [],
  },
};

export default nextConfig;
