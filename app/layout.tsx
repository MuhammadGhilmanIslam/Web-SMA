import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SMA Bina Bangsa — Sekolah Unggulan Berprestasi",
    template: "%s — SMA Bina Bangsa",
  },
  description: "SMA Bina Bangsa adalah sekolah menengah atas unggulan yang berkomitmen mencetak generasi beriman, berprestasi, dan berwawasan global.",
  keywords: ["SMA Bina Bangsa", "sekolah unggulan", "pendidikan", "PPDB", "SMA terbaik"],
  authors: [{ name: "SMA Bina Bangsa" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "SMA Bina Bangsa",
    title: "SMA Bina Bangsa — Sekolah Unggulan Berprestasi",
    description: "Sekolah menengah atas unggulan yang mencetak generasi beriman, berprestasi, dan berwawasan global.",
    images: [{ url: "/hero.jpg", width: 1200, height: 630, alt: "SMA Bina Bangsa" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMA Bina Bangsa",
    description: "Sekolah unggulan berprestasi. Daftar PPDB sekarang!",
    images: ["/hero.jpg"],
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  themeColor: "#1B3A6B",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SMA Bina Bangsa",
  },
};

import { NextIntlClientProvider } from "next-intl";
import { getMessages, getLocale } from "next-intl/server";
import InstallPWABanner from "@/components/InstallPWABanner";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const messages = await getMessages();
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          {children}
          <InstallPWABanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
