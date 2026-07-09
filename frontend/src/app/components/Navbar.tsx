"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Sling as HamburgerSling } from 'hamburger-react';


export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Ez figyeli a görgetést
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
    { name: "Rólunk", href: "/rolunk" },
    { name: "Szolgáltatások", href: "/szolgaltatasok" },
    { name: "Referenciák", href: "/referenciak" },
  ];

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: "easeInOut" }}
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
        {/* absolute left-1/2 -translate-x-1/2 középre húzás */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-600 hover:text-black text-xl font-medium transition-colors tracking-wide"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* 3. JOBB OLDAL: KAPCSOLAT GOMB */}
        <div className="hidden md:flex items-center gap-6">

          <Link 
            href="/kapcsolat"
            className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-lg font-medium 
                       hover:bg-[#b5a490] transition-all hover:shadow-lg"
          >
            Kapcsolat
          </Link>
        </div>

        {/* MOBIL MENÜ GOMB (Hamburger)*/}
        <div 
        className="md:hidden hamburger-wrapper z-50">
          <HamburgerSling 
          toggled={mobileMenuOpen} toggle={setMobileMenuOpen} 
          size={30}
          direction="right"
          duration={0.3}
          distance="lg"
          rounded
          label="Show menu"
          color="#000000"
          easing="ease-out"/>
        </div>
          
      </div>

      {/* MOBIL MENÜ LENYÍLÓ RÉSZ */}
{/* MOBIL MENÜ LENYÍLÓ RÉSZ */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }} 
            transition={{ duration: 0.25, ease: "easeInOut" }}
            /* JAVÍTÁS 1: Kivettük a 'py-6'-ot innen, hogy az animáció 
               gördülékenyen, akadásmentesen tudjon elindulni lefelé. */
            className="md:hidden w-full border-t border-gray-200/30 px-6 overflow-hidden"
          >
            {/* JAVÍTÁS 2: A függőleges térközt (pt-4 pb-6) átraktuk ide a belső divre. 
               Így megmarad a szép prémium elrendezés, de nem zavar be a magasság animációnak. */}
            <div className="flex flex-col gap-5 pt-4 pb-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-black text-lg text-center font-medium py-2 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                href="/kapcsolat"
                className="bg-black hover:bg-[#b5a490] transition-all hover:shadow-lg text-white text-center py-3.5 rounded-full text-lg font-medium mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                Kapcsolat
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}