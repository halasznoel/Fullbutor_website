import type { Metadata } from "next";
// 1. Kicseréljük az Inter-t Poppins-ra
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
export const dynamic = "force-dynamic";

// 2. Beállítjuk a Poppins betűtípust (vastagságok és magyar ékezetek támogatása)
const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Full Bútor Kft.",
  description: "Egyedi bútorgyártás",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      {/* 3. Itt mondjuk meg a body-nak, hogy a poppins.className-t használja */}
      <body className={poppins.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
