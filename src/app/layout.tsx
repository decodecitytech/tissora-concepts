import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { GuestProvider } from "@/components/providers/GuestProvider";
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
    "TISSORA CONCEPTS | Luxury Wedding & Event Management, Ahmedabad",
  description:
    "TISSORA CONCEPTS is a luxury wedding planning, event design, and production firm based in Ahmedabad, Gujarat with 5+ years of experience. Creating experiences and crafting memories across destination weddings, décor, production, fabrication, entertainment, and hospitality.",
  keywords: [
    "TISSORA CONCEPTS",
    "Event Management Firm Ahmedabad",
    "Luxury Wedding Management Ahmedabad",
    "Wedding Planning Ahmedabad",
    "Wedding Decor and Design",
    "Destination Wedding Planning",
    "Event Production Gujarat",
    "Fabrication and Custom Structures",
    "Artist and Entertainment Management",
    "Hospitality and Guest Management",
    "Corporate Events Ahmedabad",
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
        <GuestProvider>{children}</GuestProvider>
      </body>
    </html>
  );
}
