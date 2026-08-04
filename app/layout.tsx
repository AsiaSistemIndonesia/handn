import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Harahap & Natapraja Law Firm | Official Portal",
  icons: {
    icon: "/img/assets/logo.jpeg",
  },
  description:
    "Harahap & Natapraja Law Firm offers specialized legal advisory, corporate governance, and dispute resolution services. Official web platform under development.",
  keywords: [
    "Harahap & Natapraja",
    "H&N Law Firm",
    "Legal Advisory",
    "Corporate Law",
    "Dispute Resolution",
    "Jakarta Law Firm",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FAF8F5] text-[#1D242B] selection:bg-[#BA9448]/20 selection:text-[#0F1D30]">
        {children}
      </body>
    </html>
  );
}
