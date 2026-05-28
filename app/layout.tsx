import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Chatbot from "@/components/Chatbot";

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const displayFont = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Skånes Eko Städ | Miljövänlig Städfirma i Skåne",
  description: "Skånes Eko Städ erbjuder professionell, trygg och miljövänlig hemstädning, flyttstädning, kontorsstädning och storstädning över hela Skåne.",
  icons: {
    icon: "/favicon-150x150.png",
    shortcut: "/favicon-150x150.png",
    apple: "/favicon-150x150.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sv"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-cream-base text-charcoal-dark antialiased">
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
