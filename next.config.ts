import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // As telas só mudam com uma nova publicação: guardar por 31 dias evita refazer imagens.
  images: { minimumCacheTTL: 2678400 },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};

export default nextConfig;
