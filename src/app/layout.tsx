import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: [
    { path: "../../public/assests/geist-sans_5.2.5/ttf/geist-sans-latin-100-normal.ttf", weight: "100", style: "normal" },
    { path: "../../public/assests/geist-sans_5.2.5/ttf/geist-sans-latin-200-normal.ttf", weight: "200", style: "normal" },
    { path: "../../public/assests/geist-sans_5.2.5/ttf/geist-sans-latin-300-normal.ttf", weight: "300", style: "normal" },
    { path: "../../public/assests/geist-sans_5.2.5/ttf/geist-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../public/assests/geist-sans_5.2.5/ttf/geist-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../public/assests/geist-sans_5.2.5/ttf/geist-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../public/assests/geist-sans_5.2.5/ttf/geist-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../public/assests/geist-sans_5.2.5/ttf/geist-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
    { path: "../../public/assests/geist-sans_5.2.5/ttf/geist-sans-latin-900-normal.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "RSD Constructions | Building the Future",
  description: "RSD Constructions delivers excellence in building projects, from modern residences to commercial landmarks with precision and quality.",
};

import SmoothScroll from "@/components/SmoothScroll";
import { ScrollProgressLine } from "@/components/ScrollProgressLine";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className={`${geistSans.className} antialiased selection:bg-orange-500/30`}>
        <SmoothScroll>
          <ScrollProgressLine />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
