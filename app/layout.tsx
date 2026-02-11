import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "주니어 부자 사전 | Junior Wealth Wiki",
  description: "초등학생을 위한 경제와 투자 학습 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <div className="min-h-screen flex flex-col">
          <header className="border-b bg-white">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl md:text-3xl font-bold text-primary">
                  💰 주니어 부자 사전
                </h1>
                <nav className="hidden md:block">
                  <ul className="flex space-x-6">
                    <li>
                      <Link href="/" className="text-sm font-medium hover:text-primary transition">
                        홈
                      </Link>
                    </li>
                    <li>
                      <Link href="/investment" className="text-sm font-medium hover:text-primary transition">
                        투자 시뮬레이터
                      </Link>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t bg-muted/50 py-6 mt-12">
            <div className="container mx-auto px-4">
              <p className="text-sm text-center text-muted-foreground">
                © 2026 Junior Wealth Wiki. 초등학생을 위한 경제 교육 플랫폼
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
