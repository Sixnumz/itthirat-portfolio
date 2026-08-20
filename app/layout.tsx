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
  title: "Nattakit — IT Portfolio",
  description: "Thoughtful digital systems by Nattakit, an IT specialist and creative builder.",
  openGraph: {
    title: "Nattakit — IT Portfolio",
    description: "IT specialist. Creative builder.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nattakit — IT Portfolio",
    description: "IT specialist. Creative builder.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
