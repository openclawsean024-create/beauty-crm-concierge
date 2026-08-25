import type { Metadata } from "next";
import { Noto_Serif_TC, Noto_Sans_TC, Playfair_Display } from "next/font/google";
import "./globals.css";

const notoSerifTC = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-serif-tc",
  display: "swap",
});

const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-sans-tc",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "美業回訪管家 | BeautyFollow Concierge",
  description: "高端美業客戶關懷 CRM — 每次回訪都像被專屬照顧",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-Hant"
      className={`${notoSerifTC.variable} ${notoSansTC.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen bg-cream-100 text-ink-900 antialiased">
        {children}
      </body>
    </html>
  );
}
