import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Empêche l'indexation du prototype par les moteurs de recherche.
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
