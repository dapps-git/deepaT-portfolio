import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-data";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Cosmotech Engineering Solutions LLP | Telecom, Civil & Electrical",
  description:
    "Cosmotech Engineering Solutions LLP delivers telecom infrastructure, civil works, electrical and network solutions from Kerala, India.",
  keywords: [
    "Cosmotech Engineering Solutions LLP",
    "Telecom Infrastructure Kerala",
    "Tower Construction",
    "Civil Works",
    "Electrical Solutions",
    "Fiber Optic Network",
  ],
  authors: [{ name: "Cosmotech Engineering Solutions LLP" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Cosmotech Engineering Solutions LLP",
    description: "Trusted telecom, civil and electrical engineering partner in Kerala.",
    url: siteConfig.url,
    siteName: "Cosmotech",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cosmotech Engineering Solutions LLP",
    description: "Premium telecom and infrastructure engineering services.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    address: siteConfig.address,
    email: siteConfig.email,
    telephone: [siteConfig.phonePrimary, siteConfig.phoneSecondary],
    url: siteConfig.url,
  };

  return (
    <html lang="en">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
