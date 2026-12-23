import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The old pricing plans are retired. Keep saved links and ads working.
    // /checkout/success and /checkout/cancel are not matched, so Stripe can still return to them.
    return [
      { source: "/pricing", destination: "/book", permanent: false },
      { source: "/checkout", destination: "/book", permanent: false },
    ];
  },
};

export default nextConfig;
