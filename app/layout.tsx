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

const baseUrl = process.env.REPLIT_DOMAINS
  ? `https://${process.env.REPLIT_DOMAINS.split(",")[0]}`
  : "http://localhost:5000";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "💋 LIVE ON A PRIVATE SITE 🔥 FREE AND FUN 👀 JOIN NOW",
  description: "💋 LIVE ON A PRIVATE SITE 🔥 FREE AND FUN 👀 JOIN NOW",
  openGraph: {
    title: "💋 LIVE ON A PRIVATE SITE 🔥 FREE AND FUN 👀 JOIN NOW",
    description: "💋 LIVE ON A PRIVATE SITE 🔥 FREE AND FUN 👀 JOIN NOW",
    url: baseUrl,
    siteName: "PRIVVAULT",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "PRIVVAULT — Private Live Stream",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "💋 LIVE ON A PRIVATE SITE 🔥 FREE AND FUN 👀 JOIN NOW",
    description: "💋 LIVE ON A PRIVATE SITE 🔥 FREE AND FUN 👀 JOIN NOW",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
