import { Inter, Space_Grotesk } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Schema from "@/components/seo/Schema";
import WhatsAppButton from "@/components/WhatsAppButton";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://inter-linktech.com"),

  title: {
    default:
      "Inter-Link Tech | Website Design, Software, AI & IT Solutions Uganda",
    template: "%s | Inter-Link Tech Uganda",
  },

  description:
    "Inter-Link Tech is a technology company in Uganda delivering professional website design, software development, AI engineering, ERP systems, cybersecurity, mobile app development, SEO, graphic design and complete IT solutions in Kampala and across East Africa.",

  keywords: [
    "website design company Kampala",
    "website development Uganda",
    "web design company Uganda",
    "software development company Uganda",
    "software development Kampala",
    "custom software development Uganda",
    "AI engineering Uganda",
    "AI development company Uganda",
    "AI automation Uganda",
    "artificial intelligence Uganda",
    "cyber security company Uganda",
    "cybersecurity services Kampala",
    "cyber security Uganda",
    "ERP systems Uganda",
    "ERP software Uganda",
    "ERP development Uganda",
    "custom ERP systems Uganda",
    "mobile app development Uganda",
    "mobile application development Kampala",
    "SEO company Uganda",
    "SEO services Kampala",
    "search engine optimization Uganda",
    "graphic design Uganda",
    "graphic design company Kampala",
    "IT services Uganda",
    "IT company Kampala",
    "IT solutions Uganda",
    "technology company Uganda",
    "technology company Kampala",
    "digital solutions Uganda",
    "IT consulting Uganda",
    "digital transformation Uganda",
    "East Africa technology company",
  ],

  authors: [
    {
      name: "Inter-Link Tech",
      url: "https://inter-linktech.com",
    },
  ],

  creator: "Inter-Link Tech",
  publisher: "Inter-Link Tech",

  category: "Technology",

  alternates: {
    canonical: "https://inter-linktech.com/",
  },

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
    locale: "en_UG",
    url: "https://inter-linktech.com/",
    siteName: "Inter-Link Tech",

    title:
      "Inter-Link Tech | Website Design, Software, AI & IT Solutions Uganda",

    description:
      "Website design, software development, AI engineering, ERP systems, cybersecurity, mobile applications, SEO, graphic design and IT solutions in Kampala and across Uganda.",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Inter-Link Tech - Technology Solutions Uganda",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Inter-Link Tech | Website Design, Software, AI & IT Solutions Uganda",

    description:
      "Website design, software development, AI engineering, ERP systems, cybersecurity, SEO, mobile apps and IT solutions in Uganda.",

    images: ["/images/og-image.jpg"],
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-UG">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <Schema />

        <Navbar />

        {children}

        <Footer />

        <WhatsAppButton />
      </body>
    </html>
  );
}