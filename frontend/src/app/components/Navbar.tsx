"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react"; // Mobil menü ikonok

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Ez a varázslat figyeli a görgetést
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    
    // Ha lefelé görgetünk ÉS már nem vagyunk a tetején -> Re elrejtés
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      // Ha felfelé görgetünk -> Megjelenítés
      setHidden(false);
    }
  });

  const navLinks = [
    { name: "Rólunk", href: "/#rolunk" },
    { name: "Szolgáltatások", href: "/#szolgaltatasok" },
    { name: "Kivitelezés", href: "/kivitelezes" }, // Ha van ilyen oldal
    { name: "Referenciák", href: "/referenciak" },
  ];

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 w-full bg-[#f9f9f9]/70 backdrop-blur-[10px] z-50 border-b border-gray-100"
    >
      <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* 1. BAL OLDAL: LOGÓ */}
        {/* A z-10 biztosítja, hogy kattintható maradjon */}
        <div className="flex-shrink-0 z-10">
          <Link href="/">
            {/* Nagyobb lett a kép (h-16) és kivettük a szöveget */}
            <img src="/logo.jpg" alt="Full Bútor Logó" className="h-16 w-auto object-contain" />
          </Link>
        </div>

        {/* 2. KÖZÉP: MENÜPONTOK */}
        {/* Itt a varázslat: absolute left-1/2 -translate-x-1/2 (Tökéletes középre húzás) */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-gray-600 hover:text-black text-xl font-medium transition-colors tracking-wide"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* 3. JOBB OLDAL: KAPCSOLAT GOMB + NYELVEK */}
        <div className="hidden md:flex items-center gap-6">

          <Link 
            href="/kapcsolat"
            className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-lg font-medium 
                       hover:bg-[#b5a490] transition-all hover:shadow-lg"
          >
            Kapcsolat
          </Link>
        </div>

        {/* MOBIL MENÜ GOMB (Hamburger) */}
        <button 
          className="md:hidden text-gray-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBIL MENÜ LENYÍLÓ RÉSZ */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-white border-t border-gray-100 px-6 py-4"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-gray-800 py-2 border-b border-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/kapcsolat"
              className="bg-gray-900 text-white text-center py-3 rounded-xl mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Kapcsolat
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}