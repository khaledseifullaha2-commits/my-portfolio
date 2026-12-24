import type { NextConfig } from "next";

const headers = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers }],
  // The old pages are now parts of the home page.
  redirects: async () => [
    { source: "/about", destination: "/#cv", permanent: false },
    { source: "/experience", destination: "/#cv", permanent: false },
    { source: "/skills-services", destination: "/#cv", permanent: false },
    { source: "/contact", destination: "/#contact", permanent: false },
  ],
};

export default nextConfig;
