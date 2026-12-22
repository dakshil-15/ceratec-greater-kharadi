export const PHONE_DISPLAY = "88228 98989";
export const PHONE_TEL = "tel:+918822898989";
export const WHATSAPP_NUMBER = "918822898989";
export const CERATEC_URL = "https://www.ceratecgroup.com";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const DEFAULT_WA_TEXT = "Hi, I'm interested in Greater Kharadi";

export const STORAGE_KEYS = {
  lead: "gk-lead",
  popup: "gk-popup",
  intro: "gk-intro",
} as const;
