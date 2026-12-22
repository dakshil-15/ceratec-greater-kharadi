import type { Metadata } from "next";
import { LandingMotion } from "@/components/landing/LandingMotion";
import { LandingProvider } from "@/components/landing/LandingProvider";
import { MobileMenu, Nav } from "@/components/landing/Nav";
import { Drawer, Modal } from "@/components/landing/Popups";
import { Specs } from "@/components/landing/Specs";
import { Dock, Enquire, Footer } from "@/components/landing/sections/Closing";
import {
  CursorAndGrain,
  Film,
  Hero,
  Loader,
  Manifesto,
  Marquee,
  Reveal,
  Trinity,
} from "@/components/landing/sections/Intro";
import { Legacy, Location, Own, Why } from "@/components/landing/sections/Location";
import { Advantage, Residences } from "@/components/landing/sections/Residences";
import { Air, Facts, Masterplan, Township } from "@/components/landing/sections/Township";
import { CERATEC_URL } from "@/lib/site";

const DESCRIPTION =
  "Codename Greater Kharadi by Ceratec Group, Awhalwadi, East Pune: a 26-acre circular master-planned township with 26 towers, 3,482 residences, 7 grand clubhouses, 50+ amenities, a school within the township and dedicated senior living. 2 BHK from ₹78.99 Lacs*, 3 BHK from ₹93.44 Lacs*, 4.5 BHK duplexes from ₹1.69 Cr*.";

export const metadata: Metadata = {
  title: { absolute: "Codename Greater Kharadi, Awhalwadi Pune | 2, 3 & 4.5 BHK Homes by Ceratec Group" },
  description: DESCRIPTION,
  openGraph: {
    title: "Codename Greater Kharadi — The Circle of Joy",
    description: "26 Acres | 26 Towers | 26 Years of Legacy. A 26-acre circular township in Awhalwadi, Greater Kharadi, by Ceratec Group.",
    images: ["/assets/render-arrival.jpg"],
    type: "website",
    siteName: "Ceratec Group",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Ceratec Group",
      url: CERATEC_URL,
      telephone: "+91-8822898989",
      slogan: "Exceeding Expectations",
    },
    {
      "@type": "ApartmentComplex",
      name: "Codename Greater Kharadi",
      description:
        "A 26-acre circular master-planned township with 26 towers, 7 clubhouses and 50+ amenities. 2 & 3 BHK homes and 4.5 BHK duplexes.",
      numberOfAccommodationUnits: 3482,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Awhalwadi, Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      telephone: "+91-8822898989",
    },
  ],
};

export default function Home() {
  return (
    <LandingProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <Loader />
      <CursorAndGrain />
      <Nav />
      <MobileMenu />

      <main id="top">
        <Hero />
        <Marquee />
        <Film />
        <Trinity />
        <Reveal />
        <Manifesto />
        <Facts />
        <Township />
        <Masterplan />
        <Air />
        <Residences />
        <Advantage />
        <Specs />
        <Location />
        <Why />
        <Legacy />
        <Own />
        <Enquire />
      </main>

      <Footer />
      <Dock />
      <Drawer />
      <Modal />
      <LandingMotion />
    </LandingProvider>
  );
}
