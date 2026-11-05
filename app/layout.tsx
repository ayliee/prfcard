import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { BrowserGuard } from "@/components/security/BrowserGuard";
import "./globals.css";
import "./responsive.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hey, I’m Ayle",
  description: "Ayle's personal bento portfolio.",
};

export const viewport: Viewport = {
  themeColor: "#171717",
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
