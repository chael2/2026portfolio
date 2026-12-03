import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy
 * - script-src의 'unsafe-inline': Next.js가 정적 페이지에 하이드레이션용 인라인 스크립트를 넣기 때문에 필요
 *   (nonce 방식은 모든 페이지를 요청마다 렌더링해야 해서 이 사이트에서는 쓰지 않음)
 * - 외부 도메인은 /toys 페이지가 쓰는 Google Fonts, cdnjs(Font Awesome)만 허용
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
  "font-src 'self' data: https://fonts.gstatic.com https://cdnjs.cloudflare.com",
  "img-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

/**
 * /toys 전용 CSP: 정적 데모 페이지는 스크립트를 외부 .js 파일로만 불러오므로
 * 'unsafe-inline' 없이 script-src 'self'만 허용한다.
 * innerHTML 이스케이프를 빠뜨려도 인라인 이벤트 핸들러(onerror 등)가 실행되지 않는다.
 */
const toysCsp = csp.replace(/script-src [^;]+/, "script-src 'self'");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false, // X-Powered-By: Next.js 헤더 제거
  images: { qualities: [75, 90] }, // 프로필 사진은 quality 90으로 제공
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // 같은 키는 나중 항목이 덮어쓴다 → /toys에서는 더 엄격한 CSP 적용
      { source: "/toys/:path*", headers: [{ key: "Content-Security-Policy", value: toysCsp }] },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
