import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Results | 8-System Audit",
  robots: { index: false, follow: false },
};

export default function ResultsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
