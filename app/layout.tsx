import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/constants/data";

import Header from "@/components/shared/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${PROFILE.name} - ${PROFILE.jobTitle}`,
  description: PROFILE.about,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased text-slate-800 bg-slate-50`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
