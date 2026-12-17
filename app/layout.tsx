import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/lib/site";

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
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "Industrial Builders Inc. | Construction Services",
    template: "%s | Industrial Builders Inc.",
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  alternates: {
    canonical: "/",
  },

  keywords: [
    "Industrial Builders Inc.",
    "construction services",
    "general contracting",
    "commercial construction",
    "industrial construction",
    "building and renovation",
  ],

  authors: [
    {
      name: siteConfig.name,
    },
  ],

  creator: siteConfig.name,
  publisher: siteConfig.name,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Industrial Builders Inc. | Construction Services",
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Industrial Builders Inc. construction services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Industrial Builders Inc. | Construction Services",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },

 icons: {
  icon: [
    {
      url: "/images/favicon.ico",
      sizes: "any",
    },
    {
      url: "/images/favicon-16x16.png",
      type: "image/png",
      sizes: "16x16",
    },
    {
      url: "/images/favicon-32x32.png",
      type: "image/png",
      sizes: "32x32",
    },
    {
      url: "/images/favicon-48x48.png",
      type: "image/png",
      sizes: "48x48",
    },
  ],
  apple: [
    {
      url: "/images/apple-touch-icon.png",
      sizes: "180x180",
      type: "image/png",
    },
  ],
  shortcut: "/images/favicon.ico",
},
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
