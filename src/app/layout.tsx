import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/env";
import { companyProfile } from "@/data/company";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const siteUrl = getSiteUrl().replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${companyProfile.name} | طباعة وتصميم وتنفيذ في الرياض`,
    template: `%s | ${companyProfile.name}`,
  },
  description: `${companyProfile.name} — ${companyProfile.tagline} مطابع في الرياض لطباعة علب المطاعم والحلويات، أكياس القهوة، الفواتير، الكروت الشخصية، البنرات، الاستكرات، اللوحات، تجهيز المعارض، والهدايا الدعائية مع توصيل لجميع مناطق المملكة وشحن لدول الخليج.`,
  keywords: [
    "مطابع في الرياض",
    "مطابع طباعة تجارية",
    "طباعة علب مطاعم",
    "طباعة علب حلويات",
    "طباعة أكياس قهوة",
    "طباعة بوكسات",
    "طباعة فواتير وسندات",
    "طباعة كروت شخصية",
    "طباعة استكرات",
    "طباعة بنرات",
    "تصميم وتركيب لوحات إعلانية",
    "طباعة لوحات مشاريع",
    "تجهيز معارض وبوب أب ورول أب",
    "هدايا دعائية للشركات",
    "طباعة تيشيرتات وأكواب",
    "توريد وتركيب أسوار المشاريع",
  ],
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: siteUrl,
    siteName: companyProfile.name,
    title: `${companyProfile.name} | طباعة، تصميم، تنفيذ`,
    description: `${companyProfile.tagline} المقر الرئيسي: ${companyProfile.headquarters}. ${companyProfile.serviceScope}`,
    images: [
      {
        url: "/images/packaging/moonlight-abaya-pack.jpeg",
        width: 1200,
        height: 900,
        alt: companyProfile.name,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: companyProfile.name,
  description: `${companyProfile.activity} ${companyProfile.tagline}`,
  url: siteUrl,
  telephone: companyProfile.phone,
  image: `${siteUrl}/images/brand/logo.jpeg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "الرياض",
    addressCountry: "SA",
  },
  areaServed: [
    { "@type": "Country", name: "المملكة العربية السعودية" },
    { "@type": "Place", name: "دول مجلس التعاون الخليجي" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={ibmPlexArabic.variable}>
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
