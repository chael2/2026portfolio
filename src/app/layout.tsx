import type { Metadata, Viewport } from "next";
import Navbar from "@/components/client/Navbar";
import Footer from "@/components/Footer";
import { InlineScript } from "@/components/InlineScript";
import { getProfile } from "@/lib/queries";
// 폰트는 npm 패키지로 자체 호스팅 → 외부 요청 없이 빌드·표시
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "./globals.css";


export const metadata: Metadata = {
  title: { default: "chael2 · Portfolio", template: "%s · chael2" },
  description: "취약점·악성코드 분석에 관심 있는 정보보호학 전공생 chael2(함유진)의 포트폴리오",
  openGraph: { title: "chael2 · Portfolio", type: "website", locale: "ko_KR" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#131312" },
    { media: "(prefers-color-scheme: light)", color: "#fbfbf9" },
  ],
};

// 첫 페인트 전에 테마 적용 (깜빡임 방지): 저장된 선택 → 없으면 기기 설정
const themeScript = `try{var t=localStorage.getItem("site_theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas">
          본문으로 건너뛰기
        </a>
        <Navbar name={profile.name} handle={profile.handle} />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-8 sm:px-6 sm:pt-12 lg:px-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
