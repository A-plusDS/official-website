/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/case-studies",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/portfolio",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/portfolio/breed-perfumes",
        destination: "/work/breed-perfumes",
        permanent: true,
      },
      {
        source: "/portfolio/event-ai",
        destination: "/work/evently-ai",
        permanent: true,
      },
      {
        source: "/portfolio/griggs-hospital",
        destination: "/work/griggs-specialist-hospital",
        permanent: true,
      },
      {
        source: "/portfolio/the-bold-reviews",
        destination: "/work/the-bold-reviews",
        permanent: true,
      },
      {
        source: "/portfolio/the-last-page",
        destination: "/work/the-last-page",
        permanent: true,
      },
      {
        source: "/portfolio/vd-autos",
        destination: "/work/vd-autos",
        permanent: true,
      },
      {
        source: "/portfolio/:path*",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/insights",
        destination: "/",
        permanent: true,
      },
      {
        source: "/insights/:path*",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
