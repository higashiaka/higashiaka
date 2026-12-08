import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Higashiaka · 포트폴리오",
  description: "Overlay-Trans, Spotchzxk, planet, 폰쉼을 소개합니다.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header className="site-header">
          <Link href="/">higashiaka<span>.</span></Link>
          <nav aria-label="포트폴리오">
            <Link href="/#projects">프로젝트</Link>
            <a href="https://github.com/higashiaka">GitHub ↗</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">Higashiaka</footer>
      </body>
    </html>
  );
}
