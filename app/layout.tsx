import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { BrowserGuard } from "@/components/security/BrowserGuard";
import { embedConfig } from "@/lib/config/embed";
import "./globals.css";
import "./responsive.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(embedConfig.url),
  title: embedConfig.title,
  description: embedConfig.description,
  alternates: {
    canonical: embedConfig.url,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: embedConfig.url,
    title: embedConfig.title,
    description: embedConfig.description,
    images: [
      {
        url: embedConfig.imageUrl,
        width: embedConfig.imageWidth,
        height: embedConfig.imageHeight,
        alt: embedConfig.imageAlt,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: embedConfig.title,
    description: embedConfig.description,
    images: [
      {
        url: embedConfig.imageUrl,
        width: embedConfig.imageWidth,
        height: embedConfig.imageHeight,
        alt: embedConfig.imageAlt,
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: embedConfig.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <BrowserGuard />
        {children}
      </body>
    </html>
  );
}
