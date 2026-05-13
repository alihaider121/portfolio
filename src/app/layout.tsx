import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: "Ali Haider — Senior SDET & QA Engineer",
  description:
    "Senior Software QA Engineer and SDET specializing in test automation, API testing, and performance engineering. ISTQB® certified, 4+ years of experience.",
  keywords: [
    "SDET",
    "QA Engineer",
    "Test Automation",
    "ISTQB",
    "Cypress",
    "Playwright",
    "ReadyAPI",
    "JMeter",
    "Ali Haider",
  ],
  authors: [{ name: "Ali Haider" }],
  openGraph: {
    title: "Ali Haider — Senior SDET & QA Engineer",
    description: "I engineer quality into the product lifecycle.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Haider — Senior SDET & QA Engineer",
    description: "I engineer quality into the product lifecycle.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
