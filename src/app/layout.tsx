import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Tissora Concepts | Premium Event Management, Production & Celebrations",
  description:
    "Tissora Concepts offers premium event management, bespoke event production, artistic event decoration, catering services, corporate event management, house inauguration decoration, and personalized birthday party planning.",
  keywords: [
    "Premium Event Management",
    "Event Production",
    "Event Decoration",
    "Corporate Event Management",
    "Birthday Party Planning",
    "House Inauguration Decoration",
    "Catering Services",
    "Tissora Concepts",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${cormorant.variable}`}>
      <body className="bg-[#0a0a0b] text-[#f8f7f4] antialiased selection:bg-[#e0b95a]/30 selection:text-[#edd37e]">
        {children}
      </body>
    </html>
  );
}
