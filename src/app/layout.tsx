'use client";'
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ConsoleSignature from "@/components/ConsoleSignature";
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

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.jewelinthemines.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Jewel in the Mines", template: "%s | Jewel in the Mines" },
  description: "Stories of discovery, faith, and adventure. A blog by Imelda Nasubo.",
  openGraph: { siteName: "Jewel in the Mines", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
  authors: [{ name: "Imelda Nasubo" }],
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  icons: {
    icon: "/favicon.ico",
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
        className={`${jost.className} ${fraunces.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: "Jewel in the Mines", description: "Stories of discovery, faith, and adventure.", inLanguage: "en" },
                { "@type": "Person", name: "Imelda Nasubo", jobTitle: "Mining Engineer", url: `${SITE}/about`, address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" } },
              ],
            }),
          }}
        />
        <Navbar />
        {children}
        <Footer /> 
        <ScrollToTop />
        <ConsoleSignature />
      </body>

    </html>
  );
}
