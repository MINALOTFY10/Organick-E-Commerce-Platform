import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // Remove the X-Powered-By header for security
  poweredByHeader: false,

  // The home page used to be a design preview. Links to it still work
  async redirects() {
    const parts = ":part(orders|addresses|favourites|change_password)";
    return [
      { source: "/designs/home", destination: "/", permanent: false },
      // The account was four pages. Now it is one
      { source: `/account/${parts}`, destination: "/account", permanent: false },
      { source: `/:lang(en|ar)/account/${parts}`, destination: "/:lang/account", permanent: false },
    ];
  },

  // Security headers applied to all routes
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

// Reads src/i18n/request.ts
export default createNextIntlPlugin()(nextConfig);
