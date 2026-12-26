import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import Script from 'next/script'
import { Inter, Geist_Mono } from "next/font/google";
import Header from '@/components/header';
import Footer from "@/components/footer";

import "./globals.css";

const geistSans = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Spentify",
  description: "A simple, clean expense tracker to manage spending, budgets, and savings.",
  applicationName: "Spentify",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="business-profile-verification"
          content="VA2nZLojUs64Oa3A7xAVNwbcgW-y3TgXwXZPg-0pmEQ"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Spentify",
              url: SITE_URL,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Spentify",
              url: SITE_URL,
              "@id": `${SITE_URL}/#organization`,
              logo: `${SITE_URL}/logo.png`,
              sameAs: [
                "https://www.instagram.com/spentify.app",
                "https://x.com/spentify__app"
              ]
            }),
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}>
        <Header />
        {children}
        <Footer />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Z5EBPGEXFC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Z5EBPGEXFC');
          `}
        </Script>
      </body>
    </html>
  );
}

