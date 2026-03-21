import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.lemonsqueezy.com",
      },
      {
        protocol: "https",
        hostname: "files.stripe.com",
      },
      // local testing db
      {
        protocol: "https",
        hostname: "zworwkgpfjlloeauksbe.supabase.co",
      },
      // production db
      {
        protocol: "https",
        hostname: "ncoqofuwgbmxxllwnhag.supabase.co",
      },
    ],
  },
};

export default nextConfig;
