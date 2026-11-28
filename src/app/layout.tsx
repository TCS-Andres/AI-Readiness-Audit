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
  title: "8-System Audit | The Creative Strategist",
  description:
    "Every business runs on 8 systems. Answer 16 quick questions, written for your industry, to find the one costing you the most and where AI can take work off your plate.",
};

export const viewport: Viewport = {
  themeColor: "#F4F3EF",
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
      <body className="min-h-screen bg-paper font-sans text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
