import type { Metadata, Viewport } from "next";
import { Herr_Von_Muellerhoff, Montserrat } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

const script = Herr_Von_Muellerhoff({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-herr-von-muellerhoff",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Codename Greater Kharadi | Ceratec Group",
};

export const viewport: Viewport = {
  themeColor: "#2A0608",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${script.variable}`}>
      {/* The landing page toggles body classes (loading, menu) before and after hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
