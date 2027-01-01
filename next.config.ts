import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ancienne adresse de la PDP de test.
  async redirects() {
    return [{ source: "/pdp-zoom", destination: "/pdp-50-50", permanent: false }];
  },
  // Empêche l'indexation du prototype par les moteurs de recherche.
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
