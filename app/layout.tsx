import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "강림이",
  description: "강림이 앱 공식 페이지",
};

// 브라우저 자동 다크모드(크롬 자동 어둡게, 삼성 인터넷 등)가 적용되지 않도록 라이트 전용으로 고정
export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" style={{ colorScheme: "only light" }}>
      <body className="bg-white text-gray-800 font-sans min-h-screen">
        <main className="max-w-2xl mx-auto px-6 py-12 fade-up">{children}</main>
        <footer className="mt-16">
          <div className="max-w-2xl mx-auto px-6 py-6 text-center text-sm text-gray-400">
            © 2026 강림이. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
