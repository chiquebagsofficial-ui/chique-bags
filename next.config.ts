import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos come from Cloudinary already resized (see the loader), so nothing is converted on Vercel.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Fewer sizes means fewer different versions of each photo are ever created.
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [96, 192, 384],
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          {
            key: "Permissions-Policy",
            value: 'camera=(), microphone=(), geolocation=(), payment=(self "https://checkout.razorpay.com" "https://api.razorpay.com")',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
