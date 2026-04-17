import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";
import withBundleAnalyzer from "@next/bundle-analyzer";

const withNextIntl = createNextIntlPlugin("./i18n/requests.ts");

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});


const isDev = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_DISABLE_CDN === 'true';

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    turbopackFileSystemCacheForDev: !isDev,
    serverComponentsHmrCache: false,
    // optimizeCss disabled — incompatible with @opennextjs/cloudflare (no css directory emitted)
    optimizePackageImports: [
      '@heroui/react',
      'yup',
      'framer-motion',
      '@splidejs/react-splide',
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    ...(isDev ? {} : {
      loader: "custom",
      loaderFile: "./lib/image-loader.ts",
    }),
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
      },
      {
        protocol: "http",
        hostname: "*",
      }
    ],
  },

  output: "standalone",
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_SOCKET_URL: process.env.NEXT_PUBLIC_SOCKET_URL,
    NEXT_PUBLIC_FINGERPRINT_KEY: process.env.NEXT_PUBLIC_FINGERPRINT_KEY,
    NEXT_PUBLIC_IS_STAGING: process.env.NEXT_PUBLIC_IS_STAGING,
    NEXT_PUBLIC_BUILD_ID: process.env.NEXT_PUBLIC_BUILD_ID,
    NEXT_PUBLIC_CDN_BASE: process.env.NEXT_PUBLIC_CDN_BASE,
    WAF_BYPASS_SECRET: process.env.WAF_BYPASS_SECRET,
  },
  async headers() {
    // Skip aggressive cache headers in dev to avoid stale assets in browser
    if (isDev) {
      return [
        {
          source: '/:path*',
          headers: [
            { key: 'X-Accel-Buffering', value: 'no' },
            { key: 'Cache-Control', value: 'no-store, must-revalidate' },
          ],
        },
      ];
    }

    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Accel-Buffering',
            value: 'no',
          },
          {
            key: 'Link',
            value: [
              '</fonts/Gilroy-Regular.woff2>; rel=preload; as=font; type=font/woff2; crossorigin',
              '</fonts/Gilroy-Bold.woff2>; rel=preload; as=font; type=font/woff2; crossorigin',
              '</fonts/Gilroy-Medium.woff2>; rel=preload; as=font; type=font/woff2; crossorigin',
              '</fonts/Gilroy-Heavy.woff2>; rel=preload; as=font; type=font/woff2; crossorigin',
              '</fonts/Montserrat-latin.woff2>; rel=preload; as=font; type=font/woff2; crossorigin',
            ].join(', '),
          },
        ],
      },
      // Static assets - 1 year cache (immutable)
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'CDN-Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/icons/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'CDN-Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/:path*.svg',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'CDN-Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Next.js static chunks - 1 year cache
      {
        source: '/_next/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'CDN-Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Fonts
      {
        source: '/fonts/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'CDN-Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // JSON/static data files
      {
        source: '/:path*.json',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
          { key: 'CDN-Cache-Control', value: 'public, max-age=86400' },
        ],
      },
    ];
  },
};

export default bundleAnalyzer(withNextIntl(nextConfig));
