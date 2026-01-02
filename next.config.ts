import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // apply these headers to all routes
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            // Allow Calendly widget scripts, connections, frames and inline styles for development.
            // NOTE: 'unsafe-inline' weakens CSP. For production use nonces or stricter policies.
            value:
              "default-src 'self'; " +
              "script-src 'self' 'unsafe-inline' https://assets.calendly.com https://calendly.com https://*.calendly.com; " +
              "connect-src 'self' https://calendly.com https://*.calendly.com https://api.calendly.com https://assets.calendly.com; " +
              "frame-src https://calendly.com https://*.calendly.com; " +
              "style-src 'self' 'unsafe-inline' https://assets.calendly.com; " +
              "img-src 'self' data: https://assets.calendly.com; " +
              "font-src 'self' data: https://assets.calendly.com;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
