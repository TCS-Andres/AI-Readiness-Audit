import type { Metadata, Viewport } from "next";
import { Quicksand, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Quicksand({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "AI Readiness Audit | The Creative Strategist",
  description:
    "Answer 7 quick questions and get your personalized AI Readiness Score, plus the specific opportunities hiding in your business. Takes about 90 seconds.",
};

export const viewport: Viewport = {
  themeColor: "#1C192A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-navy font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
