import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FRESHSENSE | Smart Food Packaging That Warns You Before Food Spoils",
  description:
    "Academic Computational Chemistry project by Muhidha Muthukumar (USN: 26BTRCN110). Explore molecular modelling behind colorimetric smart food packaging and test the interactive freshness simulator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-canvas font-sans text-charcoal antialiased selection:bg-botanical/15 selection:text-botanical">
        {children}
      </body>
    </html>
  );
}
