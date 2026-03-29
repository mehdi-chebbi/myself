import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { shopConfig } from "@/config/shop-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: shopConfig.seo.title,
  description: shopConfig.seo.description,
  icons: {
    icon: shopConfig.images.logo,
    apple: "/logo.svg",
  },
  openGraph: {
    title: shopConfig.seo.title,
    description: shopConfig.seo.description,
    url: shopConfig.seo.url,
    siteName: shopConfig.name,
    images: [
      {
        url: shopConfig.images.logo,
        width: 512,
        height: 512,
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
