import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Anton, Barlow } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Interactions from "@/components/Interactions";
import MobileBar from "@/components/MobileBar";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const barlow = Barlow({ variable: "--font-barlow", weight: ["400", "500", "600", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://washzilla.co.uk"),
  title: "Washzilla | Pressure Washing & Exterior Cleaning",
  description: "Driveway, patio, roof, gutter and commercial exterior cleaning. Washzilla destroys dirt — free quotes, fully insured.",
  authors: [{ name: "Washzilla" }],
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.png" },
  verification: { google: "jlnYGCvAVgSkcYyQvTcKV09ndLPAvsl-2zyf0ojdtBc" },
  openGraph: { type: "website", images: ["/og-image.jpg"] },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${barlow.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBar />
        <Interactions />
        <Analytics />
      </body>
    </html>
  );
}
