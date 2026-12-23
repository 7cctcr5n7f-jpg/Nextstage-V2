import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nextstage.co.za"),
  title: {
    default: "NextStage | Your business starts here.",
    template: "%s | NextStage",
  },
  description:
    "Everything your business needs to start, establish and grow. Business setup, branding, websites, business systems and AI automation, all with one partner.",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "NextStage",
    title: "NextStage | Your business starts here.",
    description: "Everything your business needs. One partner.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}