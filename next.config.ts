import type { NextConfig } from "next";
import withBundleAnalyzerInit from "@next/bundle-analyzer";

// Exclude incorrectly prefixed integration credentials from the compiler.
// Vercel injects runtime credentials separately into server functions.
if (process.env.NEXT_PHASE === "phase-production-build" || process.argv.includes("build") || process.env.NODE_ENV === "development") {
  for (const key of Object.keys(process.env)) {
    if (/^(NEXT_PUBLIC_){1,2}SUPABASE_ANON_KEY_/.test(key)) delete process.env[key];
  }
}

const withBundleAnalyzer = withBundleAnalyzerInit({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,

  // No `output` override — the default (Node server) is the correct choice for
  // Vercel, which handles build/runtime natively (image optimization API,
  // static + dynamic rendering, etc.). `output: 'export'`/`'standalone'` are
  // for other hosts, not Vercel.

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "nqgapnpiaovscbqhiusy.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/videos/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
