import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito } from "next/font/google";



export const metadata: Metadata = {
  title: 'PrimeGo Araç Kiralama Samsun',
  description: 'Samsun\'da güvenilir ve uygun fiyatlı araç kiralama hizmetleri. Geniş araç filomuzla konforlu yolculuklar için hemen rezervasyon yapın.',
  keywords: ["araç kiralama, Samsun araç kiralama, PrimeGo, uygun fiyatlı araba, kiralık araba Samsun"],
  openGraph: {
    "title": "PrimeGo Araç Kiralama Samsun",
    "description": "Samsun'da güvenilir ve uygun fiyatlı araç kiralama hizmetleri. Geniş araç filomuzla konforlu yolculuklar için hemen rezervasyon yapın.",
    "url": "/",
    "siteName": "PrimeGo",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/elegant-uber-driver-giving-taxi-ride_23-2149241747.jpg",
        "alt": "PrimeGo Kiralık Araba"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "PrimeGo Araç Kiralama Samsun",
    "description": "Samsun'da güvenilir ve uygun fiyatlı araç kiralama hizmetleri. Geniş araç filomuzla konforlu yolculuklar için hemen rezervasyon yapın.",
    "images": [
      "http://img.b2bpic.net/free-photo/elegant-uber-driver-giving-taxi-ride_23-2149241747.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunito.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
