import type { Metadata } from "next";
import "@fontsource/kanit/400.css";
import "@fontsource/kanit/500.css";
import "@fontsource/kanit/600.css";
import "@fontsource/kanit/700.css";
import "@fontsource/anuphan/400.css";
import "@fontsource/anuphan/500.css";
import "@fontsource/anuphan/600.css";
import "@fontsource/anuphan/700.css";
import "./globals.css";
import "./effects.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://itthirat-portfolio.vercel.app"),
  title: "Itthirat Dev — Frontend Developer",
  description: "พอร์ตโฟลิโอของ Itthirat Dev ผู้พัฒนาเว็บไซต์สาย Frontend",
  openGraph: {
    title: "Itthirat Dev — Frontend Developer",
    description: "Website Frontend Developer ที่สร้างเว็บสวยและลื่นไหล",
    images: [
      { url: "/og-itthirat.gif", width: 512, height: 288, type: "image/gif" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Itthirat Dev — Frontend Developer",
    description: "Website Frontend Developer ที่สร้างเว็บสวยและลื่นไหล",
    images: ["/og-itthirat.gif"],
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
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
