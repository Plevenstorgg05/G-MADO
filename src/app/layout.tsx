import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import MobileCallBar from "@/components/ui/MobileCallBar";
import CookieBanner from "@/components/ui/CookieBanner";
import CustomCursor from "@/components/ui/CustomCursor";

const dmSans = DM_Sans({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gmado-transport.com"),
  title: {
    default: "G-MADO Transport — Premium UK ⇄ Bulgaria Transport Services",
    template: "%s | G-MADO Transport",
  },
  description:
    "Premium door-to-door transportation between the UK and Bulgaria. Luggage, furniture, appliances, mattresses and more. Professional, insured, reliable.",
  keywords: [
    "UK to Bulgaria transport",
    "Bulgaria luggage transport",
    "furniture transport UK Bulgaria",
    "door-to-door delivery Bulgaria",
    "UK Bulgaria moving services",
    "European transportation services",
    "транспорт България Великобритания",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: "bg_BG",
    title: "G-MADO Transport — Premium UK ⇄ Bulgaria Transport",
    description:
      "Safe, reliable, and professional door-to-door transport between the UK and Bulgaria.",
    siteName: "G-MADO Transport",
  },
  twitter: {
    card: "summary_large_image",
    title: "G-MADO Transport",
    description: "Premium UK ⇄ Bulgaria Transport Services",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <WhatsAppButton />
          <MobileCallBar />
          <CookieBanner />
          <CustomCursor />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
