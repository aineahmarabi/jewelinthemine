'use client";'
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Navbar from "@/components/Navbar";
import { Fraunces, Jost } from 'next/font/google';
import "./globals.css";

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500', '700'], // Add more weights if needed
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Jewel in the Mines",
  description: "A blog by Imelda Nasubo",
  icons: {
    icon: "/favicon.ico"}
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jost.className} ${fraunces.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer /> 
        <ScrollToTop />
      </body>

    </html>
  );
}
