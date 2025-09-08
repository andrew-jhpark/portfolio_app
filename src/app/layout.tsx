import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "박재홍 | Web Developer & Planner",
  description: "Modern, User-Centered Web Experiences를 만드는 웹 개발자 박재홍의 포트폴리오입니다.",
  keywords: ["웹개발자", "프론트엔드", "React", "Next.js", "포트폴리오"],
  authors: [{ name: "박재홍" }],
  openGraph: {
    title: "박재홍 | Web Developer & Planner",
    description: "Modern, User-Centered Web Experiences를 만드는 웹 개발자 박재홍의 포트폴리오입니다.",
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "박재홍 | Web Developer & Planner",
    description: "Modern, User-Centered Web Experiences를 만드는 웹 개발자 박재홍의 포트폴리오입니다.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
