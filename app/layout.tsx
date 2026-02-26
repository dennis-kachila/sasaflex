import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SasaFlex - Expert Electronics Repair Services | Mobile, Laptop & Computer Repair",
  description: "Trusted electronics repair services in Kenyatta University. We fix mobile phones, laptops, computers, game consoles & more. Fast 24-hour turnaround, 6-month warranty, expert technicians. Free diagnostics!",
  keywords: ["electronics repair", "mobile phone repair", "laptop repair", "computer repair", "Kenyatta University", "KM Market", "screen replacement", "battery replacement", "virus removal"],
  openGraph: {
    title: "SasaFlex - Expert Electronics Repair Services",
    description: "Fast, reliable electronics repair with 6-month warranty. Mobile phones, laptops, computers & more.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
