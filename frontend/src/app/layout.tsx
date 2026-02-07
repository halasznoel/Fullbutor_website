import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar"; // 1. Itt importáljuk
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Full Bútor Kft.",
  description: "Egyedi bútorok gyártása",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body className="antialiased bg-gray-50 text-gray-900">
        
        {/* 2. Itt jelenítjük meg a menüt minden oldal tetején */}
        <Navbar />
        {children}
        <Footer />
        
      </body>
    </html>
  );
}