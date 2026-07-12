import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NexFrame | Premium Framer Templates for Business",
  description:
    "Professional Framer website templates starting at $99. Trusted by 2,000+ customers. Launch your business site in hours with step by step video tutorials. No coding required.",
  keywords: [
    "Framer templates",
    "website templates",
    "business website",
    "Framer",
    "web design templates",
    "NexFrame",
  ],
  authors: [{ name: "NexFrame" }],
  openGraph: {
    title: "NexFrame | Premium Framer Templates for Business",
    description:
      "Professional Framer website templates starting at $99. Trusted by 2,000+ customers.",
    url: "https://nexframe.com",
    siteName: "NexFrame",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexFrame | Premium Framer Templates for Business",
    description:
      "Professional Framer website templates starting at $99. Trusted by 2,000+ customers.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable}`}>
      <head>
        {/* Gambetta font from fontshare CDN */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=gambetta@500,700&display=swap"
        />
      </head>
      <body className="font-sans bg-black text-white antialiased flex flex-col min-h-screen">
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
