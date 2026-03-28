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

export const metadata: Metadata = {
  title: "Babatunde Stephen Ogundele",
  description: "I design and build beautiful, functional websites that merge creativity with purpose. Every project is an opportunity to push boundaries and create something memorable.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <title>Babatunde Stephen Ogundele</title>
      <meta name="description" content="  I design, build, and maintain the pipelines, platforms, and infrastructure that power mission-critical applications, from banking systems to fintech unicorns to government portals." />
      <meta name="keywords" content="DevOps, backend development, emerge, emergetechnologies, portfolio, creative agency" />
      <meta name="author" content="Oluwasusi Stephen Olayemi" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
