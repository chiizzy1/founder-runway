import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "RunwayOS | When Will Your Startup Die?",
  description:
    "Calculate your startup runway in 30 seconds. Built by Chinwuba Israel - Fullstack Design Engineer & AI Specialist.",
  keywords: [
    "startup runway calculator",
    "burn rate calculator",
    "startup financial planning",
    "runway analysis",
    "default alive",
    "Chinwuba Israel",
    "MVP development",
  ],
  authors: [{ name: "Chinwuba Israel", url: "https://izzydevbuilds.vercel.app" }],
  creator: "Chinwuba Israel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://runwayos.app",
    title: "RunwayOS | When Will Your Startup Die?",
    description: "Calculate your startup runway in 30 seconds. Financial clarity for founders.",
    siteName: "RunwayOS",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RunwayOS - Startup Runway Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RunwayOS | When Will Your Startup Die?",
    description: "Calculate your startup runway in 30 seconds. Financial clarity for founders.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
